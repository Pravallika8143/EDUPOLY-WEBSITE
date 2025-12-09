/* eslint-disable */
// @ts-nocheck
import React, { useEffect, useState } from "react";

export default function AdminStudents() {
  const [students, setStudents] = useState([]);

  const getStudents = () => {
    const token = localStorage.getItem("token"); 

    fetch("http://localhost:3500/api/register/all", {
      headers: {
        Authorization: `Bearer ${token}`, 
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("API Response:", data);

        if (data.success) {
          setStudents(data.data); 
        } else {
          alert(data.msg || "Failed to load students");
        }
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    getStudents();
  }, []);

  const handleDelete = async (id) => {
    const yes = window.confirm("Do you want to delete this student?");
    if (!yes) return;

    const token = localStorage.getItem("token");

    const res = await fetch(`http://localhost:3500/api/register/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`, 
      },
   });

    const data = await res.json();

    if (data.success) {
      alert("Student Deleted Successfully");
      getStudents();
    } else {
      alert("Error: " + data.message);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Registered Students</h2>

      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Technology</th>
            <th>Total Fee</th>
            <th>Amount Paid</th>
            <th>Installment</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td>{s.username}</td>
              <td>{s.email}</td>
              <td>{s.mobilenumber || s.phone}</td>
              <td>{s.technology}</td>
              <td>{s.totalFee}</td>
              <td>{s.amountPaid}</td>
              <td>{s.installmentType}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}