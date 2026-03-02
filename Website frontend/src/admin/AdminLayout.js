/* eslint-disable */
// @ts-nocheck
import React, { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
export default function AdminLayout() {
  const [notifCount, setNotifCount] = useState(0);
  const navigate = useNavigate();
    useEffect(() => {
    const ws = new WebSocket("ws://localhost:3500");
    ws.onopen = () => console.log("WS Connected (Admin Global)");
    ws.onmessage = (evt) => {
      try {
        const msg = JSON.parse(evt.data);

        if (msg.event === "NEW_PAYMENT") {
          setNotifCount(prev => prev + 1);
        }
      } catch (e) {
        console.error("WS Parse Error", e);
      }
    };
    ws.onclose = () => console.log("WS Closed");
      return () => ws.close();
  }, []);
    function openNotifications() {
    setNotifCount(0);
    navigate("/admin/pending-payments");
  }
    return (
    <>
x      <div style={{
        width: "100%",
        background: "#f8f9fa",
        padding: "12px 20px",
        display: "flex",
        justifyContent: "flex-end"
      }}>
        <button
          className="btn btn-light position-relative"
          onClick={openNotifications}
        >
          🔔
          {notifCount > 0 && (
            <span
              className="badge bg-danger position-absolute"
              style={{ top: "-5px", right: "-5px" }}
            >
              {notifCount}
            </span>
          )}
        </button>
      </div>
     <Outlet />
    </>
  );
}
