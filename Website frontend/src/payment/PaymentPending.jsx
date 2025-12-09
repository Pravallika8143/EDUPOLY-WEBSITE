import React, { useEffect, useState } from "react";

export default function PendingPayments() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://localhost:3500/api/payment/pending", {
      headers: {
        "Authorization": `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(result => {
        console.log("API Response:", result);

        if (Array.isArray(result.data)) {
          setData(result.data);
        } else {
          setData([]);
        }
      })
      .catch(err => console.log(err));
  }, []);

  const approve = async (id) => {
    const token = localStorage.getItem("token");

    await fetch(`http://localhost:3500/api/payment/approve/${id}`, {
      method: "PUT",
      headers: {
        "Authorization": `Bearer ${token}`,
      }
    });

    alert("Approved");
    window.location.reload();
  };

  const reject = async (id) => {
    const token = localStorage.getItem("token");

    await fetch(`http://localhost:3500/api/payment/reject/${id}`, {
      method: "PUT",
      headers: {
        "Authorization": `Bearer ${token}`,
      }
    });

    alert("Rejected");
    window.location.reload();
  };

  return (
    <div className="container mt-4">
      <h3>Pending Payments</h3>

      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>User</th>
            <th>Course</th>
            <th>Amount Paid</th>
            <th>Screenshot</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center">
                No Pending Payments
              </td>
            </tr>
          ) : (
            data.map((p) => (
              <tr key={p._id}>
                <td>{p.username}</td>
                <td>{p.registrationId?.technology}</td>
                <td>{p.amountPaid}</td>

                <td>
                  {p.screenshot ? (
                    <img
                      src={`http://localhost:3500/uploads/screenshots/${p.screenshot}`}
                      width="90"
                      height="90"
                      style={{ objectFit: "cover", borderRadius: "5px" }}
                    />
                  ) : (
                    "No Image"
                  )}
                </td>

                <td>
                  <button
                    className="btn btn-success me-2"
                    onClick={() => approve(p._id)}
                  >
                    Approve
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() => reject(p._id)}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>

      </table>
    </div>
  );
}