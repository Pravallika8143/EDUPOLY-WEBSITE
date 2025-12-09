/* eslint-disable */
// @ts-nocheck
import React, { useEffect, useState } from "react";

export default function AdminRegisters() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [technology, setTechnology] = useState("");
  const [technologies, setTechnologies] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    getStudents();
  }, []);

  useEffect(() => {
    fetch("http://localhost:3500/api/technology") 
      .then((res) => res.json())
      .then((data) => {
        setTechnologies(data.data || data);
      })
      .catch((err) => console.error("Error fetching technologies:", err));
  }, []);

  const getStudents = async () => {
    if (!token) {
      console.log("No token found");
      return;
    }

    try {
      const res = await fetch("http://localhost:3500/api/register/all", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (data.success) setStudents(data.data);
      else setStudents([]);
    } catch (err) {
      console.log("Fetch Error:", err);
    }
  };

  const deleteStudent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;

    try {
      const res = await fetch(`http://localhost:3500/api/register/delete/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (data.success) getStudents();
      else alert("Delete failed: " + data.message);
    } catch (err) {
      console.log("Delete Error:", err);
      alert("Something went wrong while deleting");
    }
  };

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.username.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase());

    const matchesTech = technology === "" || student.technology === technology;

    return matchesSearch && matchesTech && student.status === "active";
  });

  const completedStudents = students.filter((student) => student.status === "completed");

  return (
    <div className="container mt-4">
      <h2>Manage Students</h2>

      <div className="d-flex gap-3 mt-3">
        <input
          type="text"
          placeholder="Search by name or email"
          className="form-control"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="form-select"
          value={technology}
          onChange={(e) => setTechnology(e.target.value)}
        >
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
                <button
                  className="btn btn-info btn-sm me-2"
                  onClick={() => (window.location.href = `/student/${student._id}`)}
                >
                  View
                </button>

                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => (window.location.href = `/edit-student/${student._id}`)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteStudent(student._id)}
                >
                  Mark Completed
                </button>
              </td>
            </tr>
          ))}

          {filteredStudents.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center text-muted">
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
              {completedStudents.map((student) => (
                <tr key={student._id}>
                  <td>{student.username}</td>
                  <td>{student.email}</td>
                  <td>{student.mobilenumber}</td>
                  <td>{student.technology}</td>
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