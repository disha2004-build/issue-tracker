function IssueList({
    issues,
    users,
    user,
    onEdit,
    onDelete,
    onAssign,
    onStatus,
    onComments
}) {
    return (
        <div className="table-container">
            <table className="issue-table">
                <thead>
                    <tr>
                        <th>Issue</th>
                        <th>Created By</th>
                        <th>Assigned To</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {issues.map((issue) => {
                        const isAdmin = user.role === "admin";

                        const canEdit = isAdmin ||
                            issue.createdBy?._id === user.id;

                        const canUpdateStatus = canEdit ||
                            issue.assignedTo?._id === user.id;

                        return (
                            <tr key={issue._id}>
                                <td>
                                    <strong>{issue.title}</strong>
                                    <p className="issue-description">
                                        {issue.description}
                                    </p>
                                </td>

                                <td>{issue.createdBy?.name || "Unknown"}</td>

                                <td>
                                    {isAdmin ? (
                                        <select
                                            value={issue.assignedTo?._id || ""}
                                            onChange={(e) =>
                                                onAssign(issue._id, e.target.value)
                                            }
                                        >
                                            <option value="" disabled>
                                                Unassigned
                                            </option>

                                            {users.map((person) => (
                                                <option
                                                    key={person._id}
                                                    value={person._id}
                                                >
                                                    {person.name}
                                                </option>
                                            ))}
                                        </select>
                                    ) : (
                                        issue.assignedTo?.name || "Unassigned"
                                    )}
                                </td>

                                <td>
                                    <select
                                        className={`status ${issue.status.toLowerCase().replace(" ", "-")}`}
                                        value={issue.status}
                                        disabled={!canUpdateStatus}
                                        onChange={(e) =>
                                            onStatus(issue._id, e.target.value)
                                        }
                                    >
                                        <option>Open</option>
                                        <option>In Progress</option>
                                        <option>Closed</option>
                                    </select>
                                </td>

                                <td>
                                    <div className="action-buttons">
                                        <button
                                            className="secondary-btn"
                                            onClick={() => onComments(issue)}
                                        >
                                            Comments
                                        </button>

                                        {canEdit && (
                                            <>
                                                <button onClick={() => onEdit(issue)}>
                                                    Edit
                                                </button>

                                                <button
                                                    className="danger-btn"
                                                    onClick={() => onDelete(issue._id)}
                                                >
                                                    Delete
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        );
                    })}

                    {issues.length === 0 && (
                        <tr>
                            <td colSpan="5" className="empty-state">
                                No issues found. Create an issue to get started.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default IssueList;