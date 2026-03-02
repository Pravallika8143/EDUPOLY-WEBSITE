/* eslint-disable */
// @ts-nocheck
import React, { useEffect, useState } from "react";
import { socket, connectSocketIfAdmin } from "../socket";
import {toast} from "react-toastify"
export default function AdminRegisters() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [technology, setTechnology] = useState("");
  const [technologies, setTechnologies] = useState([]);
  const token = localStorage.getItem("token");
  useEffect(() => {
    getStudents();
    connectSocketIfAdmin();
  }, []);
  useEffect(() => {
    socket.on("NEW_PAYMENT", () => {
      getStudents(); 
    });
    socket.on("PAYMENT_APPROVED", () => {
      getStudents(); 
    });
    socket.on("PAYMENT_REJECTED", () => {
      getStudents();
    });
    return () => {
      socket.off("NEW_PAYMENT");
      socket.off("PAYMENT_APPROVED");
      socket.off("PAYMENT_REJECTED");
    };
  }, []);
const getStudents = async () => {
    try {
      const res = await fetch("http://localhost:3500/api/register/all", {
        headers: { Authorization: `Bearer ${token}` },
      });
    const data = await res.json();
      if (data.success) setStudents(data.data);
      else setStudents([]);
    } catch (err) {
      console.log("Error fetching students:", err);
    }
  };
const deleteStudent = async (id) => {
    if (!window.confirm("Are you sure you want to mark this student completed?"))
      return;
    try {
      const res = await fetch(`http://localhost:3500/api/register/delete/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) getStudents();
      else 
        // alert("Delete failed: " + data.message);
        toast.warning("Delete failed: " + data.message)
    } catch (err) {
      console.log("Delete Error:", err);
    }
  };
    const filteredStudents = students.filter((student) => {
    const matchesSearch =student.username.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase());
    const matchesTech = technology === "" || student.technology === technology;
    return matchesSearch && matchesTech && student.status === "active";
  });
const completedStudents = students.filter((st) => st.status === "completed");
  return (
    <div className="container mt-4">
      <h2>Manage Students</h2>
       <div className="d-flex gap-3 mt-3">
        <input type="text" placeholder="Search by name or email"
          className="form-control" onChange={(e) => setSearch(e.target.value)}
        />
        <select className="form-select" value={technology}
          onChange={(e) => setTechnology(e.target.value)}>
          <option value="">All Technologies</option>
          {technologies.map((tech) => (
            <option key={tech._id || tech.name} value={tech.name || tech.technology}>
              {tech.name || tech.technology}
            </option>
          ))}
        </select>
      </div>
      <table className="table table-bordered mt-4">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Technology</th>
            <th>Payments</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map((student) => (
            <tr key={student._id}>
              <td>{student.username}</td>
              <td>{student.email}</td>
              <td>{student.mobilenumber}</td>
              <td>{student.technology}</td>
              <td>
                {student.paymentCount ?? 0} payments{" "}
                {student.hasNewPayment && (
                  <span
                    style={{
                      background: "red",
                      color: "white",
                      padding: "2px 6px",
                      fontSize: "11px",
                      borderRadius: "6px",
                      marginLeft: "6px",
                    }}>NEW</span>)}
              </td>
              <td>
                <button className="btn btn-info btn-sm me-2"
                  onClick={() => (window.location.href = `/student/${student._id}`)}> View</button>
                <button className="btn btn-warning btn-sm me-2"
                  onClick={() => (window.location.href = `/edit-student/${student._id}`)}>Edit</button>
                <button className="btn btn-danger btn-sm"
                  onClick={() => deleteStudent(student._id)}>Mark Completed</button>
              </td>
            </tr>
          ))}
          {filteredStudents.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center text-muted">
                No students found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {completedStudents.length > 0 && (
        <div className="mt-5">
          <h3>Completed Students</h3>
          <table className="table table-bordered mt-3">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Technology</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {completedStudents.map((st) => (
                <tr key={st._id}>
                  <td>{st.username}</td>
                  <td>{st.email}</td>
                  <td>{st.mobilenumber}</td>
                  <td>{st.technology}</td>
                  <td className="text-success fw-bold">Completed</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}