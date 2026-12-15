import { useState, useEffect } from "react";
import api from "../services/api";

function Comments({ issue, onClose }) {
    const [comments, setComments] = useState([]);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        api.get(`/issues/${issue._id}/comments`)
            .then((res) => setComments(res.data))
            .catch(() => setError("Failed to load comments"));
    }, [issue._id]);

    const addComment = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await api.post(
                `/issues/${issue._id}/comments`,
                { message }
            );

            setComments((previous) => [...previous, response.data]);
            setMessage("");
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to add comment"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="panel">
            <div className="section-header">
                <h2>Comments: {issue.title}</h2>
                <button className="secondary-btn" onClick={onClose}>
                    Close
                </button>
            </div>

            {error && <div className="error">{error}</div>}

            {comments.length === 0 && <p>No comments yet.</p>}

            {comments.map((comment) => (
                <div className="comment" key={comment._id}>
                    <strong>{comment.userId?.name || "User"}</strong>
                    <small>
                        {new Date(comment.createdAt).toLocaleString()}
                    </small>
                    <p>{comment.message}</p>
                </div>
            ))}

            <form onSubmit={addComment}>
                <textarea
                    placeholder="Write a comment..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows="3"
                    required
                />

                <button disabled={loading}>
                    {loading ? "Posting..." : "Add Comment"}
                </button>
            </form>
        </div>
    );
}

export default Comments;