import { useState } from "react";
import API from "../services/api";
import "./CitizenForm.css";

function CitizenForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    constituency: "",
    category: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/grievances", formData);

      alert("Grievance Submitted Successfully!");

      setFormData({
        name: "",
        phone: "",
        constituency: "",
        category: "",
        description: "",
      });
    } catch (error) {
      alert("Submission Failed!");
      console.error(error);
    }
  };

  return (
    <div className="form-container">

      <div className="form-card">

        <h2>Submit Your Grievance</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Enter Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Enter Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="constituency"
            placeholder="Enter Constituency"
            value={formData.constituency}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="category"
            placeholder="Enter Category"
            value={formData.category}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Describe your grievance"
            rows="5"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Submit Grievance
          </button>

        </form>

      </div>

    </div>
  );
}

export default CitizenForm;