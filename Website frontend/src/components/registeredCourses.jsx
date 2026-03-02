import React, { useEffect, useState } from "react";

  function RegisteredCourses() {
  const [courses, setCourses] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));
  useEffect(() => {
    if (user?._id) {
      fetch(`http://localhost:3500/api/register/user-courses/${user._id}`)
        .then(res => res.json())
        .then(data => {
          console.log("Fetched Courses =", data);
          setCourses(data.courses || []);
        })
        .catch(err => console.error("Fetch Error:", err));
    }
  }, [user?._id]);
  if (courses.length === 0) {
    return <h3 className="mt-4 text-center">No Registered Courses</h3>;
  }
  return (
    <div className="container mt-4">
      <h2 className="mb-4">Registered Courses</h2>
      <table className="card show-sm h-100">
        <thead>
          <tr>
            <th>Technology</th>
            <th>Total Fee</th>
            <th>Installment Type</th>
          </tr>
        </thead>
        <tbody>
          {courses.map(c => (
            <tr key={c._id}>
              <td>{c.technology}</td>
              <td>{c.totalFee}</td>
              <td>{c.installmentType}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default RegisteredCourses;
