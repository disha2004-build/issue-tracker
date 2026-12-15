import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import IssueForm from "../components/IssueForm";
import IssueList from "../components/IssueList";
import Comments from "../components/Comments";
import api from "../services/api";

function Dashboard() {
    const navigate = useNavigate();

    const [user] = useState(() =>
        JSON.parse(localStorage.getItem("user") || "null")
    );

    const [issues, setIssues] = useState([]);
    const [users, setUsers] = useState([]);
    const [counts, setCounts] = useState({
        total: 0,
        open: 0,
        inProgress: 0,
        closed: 0
    });

    const [showForm, setShowForm] = useState(false);
    const [editingIssue, setEditingIssue] = useState(null);
    const [selectedIssue, setSelectedIssue] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const loadData = useCallback(async () => {
        if (!user) return;

        setError("");

        try {
            const [issueResponse, countResponse] = await Promise.all([
                api.get("/issues"),
                api.get("/issues/dashboard")
            ]);

            setIssues(issueResponse.data);
            setCounts(countResponse.data);

            if (user.role === "admin") {
                const response = await api.get("/users");
                setUsers(response.data);
            }
        } catch (err) {
            if (err.response?.status === 401) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                navigate("/");
                return;
            }

            setError("Failed to load dashboard");
        } finally {
            setLoading(false);
        }
    }, [user, navigate]);

    useEffect(() => {
        if (!user) {
            navigate("/");
        } else {
            loadData();
        }
    }, [user, navigate, loadData]);

    const deleteIssue = async (id) => {
        if (!window.confirm("Are you sure you want to delete this issue?")) {
            return;
        }

        try {
            await api.delete(`/issues/${id}`);
            setSelectedIssue(null);
            setEditingIssue(null);
            setShowForm(false);
            await loadData();
        } catch (err) {
            setError(err.response?.data?.message || "Delete failed");
        }
    };

    const assignIssue = async (id, userId) => {
        try {
            await api.patch(`/issues/${id}/assign`, { userId });
            await loadData();
        } catch (err) {
            setError(err.response?.data?.message || "Assignment failed");
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await api.patch(`/issues/${id}/status`, { status });
            await loadData();
        } catch (err) {
            setError(err.response?.data?.message || "Status update failed");
        }
    };

    const closeForm = () => {
        setShowForm(false);
        setEditingIssue(null);
    };

    const saveIssue = () => {
        closeForm();
        loadData();
    };

    if (!user) return null;

    return (
        <>
            <Navbar user={user} />

            <main className="dashboard">
                <h1>Dashboard</h1>
                <p className="subtitle">
                    Welcome, {user.name}. Manage and track your issues.
                </p>

                {error && <div className="error">{error}</div>}

                <div className="stats-grid">
                    <div className="stat-card total-card">
                        <p>Total Issues</p>
                        <h2>{counts.total}</h2>
                    </div>

                    <div className="stat-card open-card">
                        <p>Open</p>
                        <h2>{counts.open}</h2>
                    </div>

                    <div className="stat-card progress-card">
                        <p>In Progress</p>
                        <h2>{counts.inProgress}</h2>
                    </div>

                    <div className="stat-card closed-card">
                        <p>Closed</p>
                        <h2>{counts.closed}</h2>
                    </div>
                </div>

                <div className="section-header">
                    <h2>All Issues</h2>

                    <button onClick={() => {
                        setEditingIssue(null);
                        setShowForm(true);
                    }}>
                        + Create Issue
                    </button>
                </div>

                {showForm && (
                    <IssueForm
                        key={editingIssue?._id || "new"}
                        issue={editingIssue}
                        onSave={saveIssue}
                        onCancel={closeForm}
                    />
                )}

                {loading ? (
                    <p>Loading issues...</p>
                ) : (
                    <IssueList
                        issues={issues}
                        users={users}
                        user={user}
                        onEdit={(issue) => {
                            setEditingIssue(issue);
                            setShowForm(true);
                        }}
                        onDelete={deleteIssue}
                        onAssign={assignIssue}
                        onStatus={updateStatus}
                        onComments={setSelectedIssue}
                    />
                )}

                {selectedIssue && (
                    <Comments
                        key={selectedIssue._id}
                        issue={selectedIssue}
                        onClose={() => setSelectedIssue(null)}
                    />
                )}
            </main>
        </>
    );
}

export default Dashboard;