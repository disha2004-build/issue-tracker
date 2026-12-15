import { useNavigate } from "react-router-dom";

function Navbar({ user }) {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <nav className="navbar">
            <h2>Issue Tracker</h2>

            <div className="nav-user">
                <span>{user.name}</span>
                <span className="role-label">{user.role}</span>
                <button onClick={logout}>Logout</button>
            </div>
        </nav>
    );
}

export default Navbar;