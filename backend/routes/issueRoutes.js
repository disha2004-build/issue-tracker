const express = require("express");
const mongoose = require("mongoose");
const Issue = require("../models/Issue");
const Comment = require("../models/Comment");
const User = require("../models/User");
const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

const statuses = ["Open", "In Progress", "Closed"];

const canEdit = (issue, user) => {
    return user.role === "admin" ||
        issue.createdBy.toString() === user._id.toString();
};

router.param("id", (req, res, next, id) => {
    if (!mongoose.isObjectIdOrHexString(id)) {
        return res.status(400).json({
            message: "Invalid issue ID"
        });
    }

    next();
});
//creating issue
router.post("/", async (req, res) => {
    try {
        const { title, description } = req.body;

        if (
            typeof title !== "string" ||
            typeof description !== "string" ||
            !title.trim() ||
            !description.trim()
        ) {
            return res.status(400).json({
                message: "Title and description are required"
            });
        }

        const issue = await Issue.create({
            title: title.trim(),
            description: description.trim(),
            createdBy: req.user._id
        });

        res.status(201).json(issue);

    } catch (error) {
        res.status(500).json({
            message: "Failed to create issue"
        });
    }
});

//get issue 
router.get("/", async (req, res) => {
    try {
        const issues = await Issue.find()
            .populate("createdBy", "name email")
            .populate("assignedTo", "name email")
            .sort({ createdAt: -1 });

        res.json(issues);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch issues"
        });
    }
});
//dashboard count
router.get("/dashboard", async (req, res) => {
    try {
        const counts = await Issue.aggregate([
            {
                $group: {
                    _id: "$status",
                    count: { $sum: 1 }
                }
            }
        ]);

        const dashboard = {
            total: 0,
            open: 0,
            inProgress: 0,
            closed: 0
        };

        counts.forEach(item => {
            dashboard.total += item.count;

            if (item._id === "Open") {
                dashboard.open = item.count;
            } else if (item._id === "In Progress") {
                dashboard.inProgress = item.count;
            } else if (item._id === "Closed") {
                dashboard.closed = item.count;
            }
        });

        res.json(dashboard);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch dashboard"
        });
    }
});

//edit issue
router.put("/:id", async (req, res) => {
    try {
        const issue = await Issue.findById(req.params.id);

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        if (!canEdit(issue, req.user)) {
            return res.status(403).json({
                message: "Permission denied"
            });
        }

        const { title, description } = req.body;

        if (
            typeof title !== "string" ||
            typeof description !== "string" ||
            !title.trim() ||
            !description.trim()
        ) {
            return res.status(400).json({
                message: "Title and description are required"
            });
        }

        issue.title = title.trim();
        issue.description = description.trim();

        await issue.save();

        res.json(issue);

    } catch (error) {
        res.status(500).json({
            message: "Failed to update issue"
        });
    }
});
//delete issue 
router.delete("/:id", async (req, res) => {
    try {
        const issue = await Issue.findById(req.params.id);

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        if (!canEdit(issue, req.user)) {
            return res.status(403).json({
                message: "Permission denied"
            });
        }

        await Comment.deleteMany({
            issueId: issue._id
        });

        await issue.deleteOne();

        res.json({
            message: "Issue deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete issue"
        });
    }
});
//assign issue to user
router.patch("/:id/assign", adminOnly, async (req, res) => {
    try {
        const { userId } = req.body;

        if (!mongoose.isObjectIdOrHexString(userId)) {
            return res.status(400).json({
                message: "Invalid user ID"
            });
        }

        const user = await User.findOne({
            _id: userId,
            role: "user"
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const issue = await Issue.findById(req.params.id);

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        issue.assignedTo = user._id;

        await issue.save();

        res.json({
            message: "Issue assigned successfully",
            issue
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to assign issue"
        });
    }
});
//update
router.patch("/:id/status", async (req, res) => {
    try {
        const { status } = req.body;

        if (!statuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        const issue = await Issue.findById(req.params.id);

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        const isAssigned =
            issue.assignedTo?.toString() ===
            req.user._id.toString();

        if (!canEdit(issue, req.user) && !isAssigned) {
            return res.status(403).json({
                message: "Permission denied"
            });
        }

        issue.status = status;

        await issue.save();

        res.json(issue);

    } catch (error) {
        res.status(500).json({
            message: "Failed to update status"
        });
    }
});
//add comments
router.post("/:id/comments", async (req, res) => {
    try {
        const { message } = req.body;

        if (typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                message: "Comment cannot be empty"
            });
        }

        const issue = await Issue.findById(req.params.id);

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        const comment = await Comment.create({
            issueId: issue._id,
            userId: req.user._id,
            message: message.trim()
        });

        await comment.populate("userId", "name");

        res.status(201).json(comment);

    } catch (error) {
        res.status(500).json({
            message: "Failed to add comment"
        });
    }
});
//view comments
router.get("/:id/comments", async (req, res) => {
    try {
        const issue = await Issue.findById(req.params.id);

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        const comments = await Comment.find({
            issueId: issue._id
        })
            .populate("userId", "name")
            .sort({ createdAt: 1 });

        res.json(comments);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch comments"
        });
    }
});

module.exports = router;