
import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const [profile, setProfile] = useState(null);
    const [matches, setMatches] = useState([]);
    const [requests, setRequests] = useState([]);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };

    const loadDashboard = async () => {
        try {
            const [profileRes, matchesRes, requestsRes] = await Promise.all([
                API.get("/profile", config),
                API.get("/matches", config),
                API.get("/requests", config)
            ]);

            setProfile(profileRes.data.profile || profileRes.data);
            setMatches(matchesRes.data.matches || []);
            setRequests(requestsRes.data.requests || []);
        } catch (err) {
            setError(err.response?.data?.message || "Could not load dashboard");
        }
    };

    useEffect(() => {
        if (!token) {
            navigate("/");
            return;
        }

        loadDashboard();
    }, []);

    const updateRequest = async (id, status) => {
        try {
            await API.put(`/requests/${id}`, { status }, config);
            alert(`Request ${status}!`);
            loadDashboard();
        } catch (err) {
            alert(err.response?.data?.message || "Could not update request");
        }
    };

    const sendRequest = async (match) => {
        const skillOffered = match.skillsYouCanTeach[0] ||
            match.student.skillsOffered[0];
        const skillWanted = match.skillsTheyCanTeach[0] ||
            match.student.skillsWanted[0];

        try {
            await API.post("/requests", {
                receiverId: match.student.id,
                skillOffered,
                skillWanted,
                message: `Hi ${match.student.name}! Let's exchange skills.`
            }, config);

            alert("Collaboration request sent!");
            loadDashboard();
        } catch (err) {
            alert(err.response?.data?.message || "Could not send request");
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    if (error) return <div className="dashboard"><p>{error}</p></div>;

    if (!profile) return <div className="dashboard">Loading dashboard...</div>;

    return (
        <div className="dashboard">
            <header className="topbar">
                <h1>SkillSwap</h1>
                <button onClick={logout}>Logout</button>
            </header>

            <section className="welcome">
                <h2>Welcome, {profile.name}!</h2>
                <p>{profile.college || "Student"} · {profile.bio}</p>
            </section>

            <div className="dashboard-grid">
                <section className="panel">
                    <h2>My Skills</h2>
                    <h3>Skills I Can Teach</h3>
                    <p>{profile.skillsOffered?.join(", ") || "Not added yet"}</p>
                    <h3>Skills I Want to Learn</h3>
                    <p>{profile.skillsWanted?.join(", ") || "Not added yet"}</p>
                </section>

                <section className="panel">
                    <h2>Skill Matches ({matches.length})</h2>
                    {matches.length === 0 && <p>No matches found yet.</p>}

                    {matches.map((match) => (
                        <div className="item" key={match.student.id}>
                            <h3>{match.student.name}</h3>
                            <span className="match-type">{match.matchType}</span>
                            <p>Can teach you: {match.skillsTheyCanTeach.join(", ") || "None"}</p>
                            <p>Can learn from you: {match.skillsYouCanTeach.join(", ") || "None"}</p>
                            <button onClick={() => sendRequest(match)}>
                                Send Request
                            </button>
                        </div>
                    ))}
                </section>

                <section className="panel">
                    <h2>Collaboration Requests ({requests.length})</h2>
                    {requests.length === 0 && <p>No requests received.</p>}

                    {requests.map((request) => (
                        <div className="item" key={request._id}>
                            <h3>{request.sender?.name || "Student"}</h3>
                            <p>{request.message}</p>
                            <p>Status: <strong>{request.status}</strong></p>

                            {request.status === "pending" && (
                                <div className="actions">
                                    <button onClick={() => updateRequest(request._id, "accepted")}>
                                        Accept
                                    </button>
                                    <button className="reject" onClick={() => updateRequest(request._id, "rejected")}>
                                        Reject
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </section>
            </div>
        </div>
    );
}

export default Dashboard;
