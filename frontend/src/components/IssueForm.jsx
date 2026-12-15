import { useState } from "react";
import api from "../services/api";

function IssueForm({ issue, onSave, onCancel }) {
    const [title, setTitle] = useState(issue?.title || "");
    const [description, setDescription] = useState(
        issue?.description || ""
    );
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const data = { title, description };

            if (issue) {
                await api.put(`/issues/${issue._id}`, data);
            } else {
                await api.post("/issues", data);
            }

            onSave();
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to save issue"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="panel">
            <h2>{issue ? "Edit Issue" : "Create Issue"}</h2>

            {error && <div className="error">{error}</div>}

            <form onSubmit={handleSubmit}>
                <label>Title</label>
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter issue title"
                    required
                />

                <label>Description</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the issue"
                    rows="4"
                    required
                />

                <div className="form-actions">
                    <button type="submit" disabled={loading}>
                        {loading ? "Saving..." : issue ? "Update Issue" : "Create Issue"}
                    </button>

                    <button
                        type="button"
                        className="secondary-btn"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

export default IssueForm;