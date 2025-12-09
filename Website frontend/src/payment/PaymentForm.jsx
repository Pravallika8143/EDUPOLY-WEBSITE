/* eslint-disable */
// @ts-nocheck
import React, { useEffect, useState } from "react";

export default function PaymentForm() {
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    registrationId: "",
    username: "",
    totalFee: 0,
    amountPaid: "0",
    due: 0,
    paymentMode: "cash",
    notes: "",
    screenshot: null,  
  });

  useEffect(() => {
    const fetchRegistration = async () => {
      const user = JSON.parse(localStorage.getItem("user"));
      const token = localStorage.getItem("token");

      try {
        const res = await fetch(
          `http://localhost:3500/api/register/byUser/${user._id}`,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        const data = await res.json();

        if (!data || !data._id) {
          alert("Registration details not found!");
          setLoading(false);
          return;
        }

        setForm((prev) => ({
          ...prev,
          registrationId: data._id,
          username: data.username,
          totalFee: data.totalFee,
          due: data.totalFee
        }));

        setLoading(false);
      } catch (err) {
        console.error(err);
      }
    };

    fetchRegistration();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "amountPaid") {
      const paid = Number(value || 0);

      setForm((prev) => ({
        ...prev,
        amountPaid: value,
        due: prev.totalFee - paid
      }));
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const allowed = ["image/jpeg", "image/png"];
    if (!allowed.includes(file.type)) {
      alert("Only JPG or PNG allowed!");
      e.target.value = "";
      return;
    }

    setForm({ ...form, screenshot: file });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));
    const token = localStorage.getItem("token");

    const formData = new FormData();

    formData.append("registrationId", form.registrationId);
    formData.append("totalFee", form.totalFee);
    formData.append("amountPaid", form.amountPaid);
    formData.append("due", form.due);
    formData.append("paymentMode", form.paymentMode);
    formData.append("notes", form.notes);

    if (form.screenshot) {
      formData.append("screenshot", form.screenshot);
    }


    const res = await fetch("http://localhost:3500/api/payment/add", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: formData
    });

    const data = await res.json();
    console.log("Response:", data);

    alert("Payment sent for admin approval!");
  };

  if (loading) return <h3 className="text-center mt-4">Loading...</h3>;

  return (
    <div className="container">
      <h3>Add Payment</h3>
      <form onSubmit={handleSubmit} className="card p-4 shadow">

        <label>Registration ID</label>
        <input className="form-control" value={form.registrationId} disabled />

        <label>Student Name</label>
        <input className="form-control" value={form.username} disabled />

        <label>Total Fee</label>
        <input className="form-control" value={form.totalFee} disabled />

        <label>Amount Paid</label>
        <input
          type="number"
          name="amountPaid"
          className="form-control"
          value={form.amountPaid}
          onChange={handleChange}
        />

        <label>Due</label>
        <input className="form-control" value={form.due} disabled />

        <label>Payment Mode</label>
        <select
          name="paymentMode"
          className="form-control"
          value={form.paymentMode}
          onChange={handleChange}
        >
          <option value="cash">Cash</option>
          <option value="upi">UPI</option>
          <option value="online">Online</option>
          <option value="bank">Bank Transfer</option>
        </select>

        <label className="mt-3">Upload Screenshot (JPG / PNG only)</label>
        <input
          type="file"
          accept="image/jpeg, image/png"
          className="form-control"
          name="screenshot"
          onChange={(e) => {
          setForm({ ...form, screenshot: e.target.files[0] });
        }}
        />

        <label>Notes</label>
        <textarea
          name="notes"
          className="form-control"
          value={form.notes}
          onChange={handleChange}
        ></textarea>

        <button className="btn btn-primary">Submit Payment</button>
      </form>
    </div>
  );
}