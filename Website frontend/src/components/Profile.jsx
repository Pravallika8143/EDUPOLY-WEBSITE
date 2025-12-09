import React, { useEffect, useState } from "react";
import ChangePassword from "./changePassword";
import { useNavigate } from "react-router-dom";

const Profile = () => {
    const [user, setUser] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    useEffect(() => {
        fetch("http://localhost:3500/user/me", {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        })
            .then(res => res.json())
            .then(data => {
                if (data.user) {
                    setUser(data.user);
                }
            });
    }, []);

    if (!user) return <h3 className='text-center mt-5'>Loading...</h3>;

    const handleClose = () => {
        navigate("/");
    };

    return (
        <div className="container mt-5" style={{ maxWidth: "600px" }}>
            <div className="card shadow p-4 position-relative">

                <button
                    className="btn btn-sm btn-danger"
                    onClick={handleClose}
                    style={{
                        position: "absolute",
                        right: "15px",
                        top: "15px",
                        padding: "5px 10px",
                    }}
                >
                    
                </button>

                <h3 className="mb-3">My Profile</h3>

                <p><b>Username:</b> {user.username}</p>
                <p><b>Email:</b> {user.email}</p>
                <p><b>Mobile:</b> {user.mobilenumber}</p>

                <hr />

                {showModal && (
                    <ChangePassword onClose={() => setShowModal(false)} />
                )}
            </div>
        </div>
    );
};

export default Profile;
