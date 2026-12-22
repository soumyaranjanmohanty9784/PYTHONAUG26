
import { useState } from "react";
import axios from "axios";
import {
  X,
  UserPlus,
  User,
  MapPin,
  Wallet,
  Calendar,
} from "lucide-react";

import "../styles/Employee.css";

function AddEmployee({ onEmployeeAdded, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    salary: "",
    city: "",
    gender: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");

    try {
      setLoading(true);

      const response = await axios.post(
        "http://127.0.0.1:8000/api/employee/create",
        {
          ...formData,
          name: formData.name.trim(),
          age: Number(formData.age),
          salary: Number(formData.salary),
        }
      );

      if (response.data.status) {
        setFormData({
          name: "",
          age: "",
          salary: "",
          city: "",
          gender: "",
        });

        if (onEmployeeAdded) {
          await onEmployeeAdded();
        }

        alert("Employee added successfully!");
        onClose();
      } else {
        setError(
          response.data.error
            ? JSON.stringify(response.data.error)
            : response.data.message || "Employee not added."
        );
      }
    } catch (err) {
      console.log("API Error:", err.response?.data || err);

      const apiError = err.response?.data;

      if (apiError?.error) {
        setError(JSON.stringify(apiError.error));
      } else if (apiError?.detail) {
        setError(apiError.detail);
      } else {
        setError(
          "Unable to add employee. Check API URL and Django server."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">

        <div className="modal-header modal-header-colored">
          <div className="modal-heading-group">
            <div className="modal-heading-icon">
              <UserPlus size={23} />
            </div>

            <div>
              <h2 className="modal-title modal-title-white">
                Add New Employee
              </h2>

              <p className="modal-subtitle">
                Enter employee information
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="modal-close"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="employee-form">

          <div className="form-group">
            <label className="form-label">Employee Name</label>

            <div className="input-icon-wrapper">
              <User size={18} className="input-icon" />

              <input
                type="text"
                name="name"
                placeholder="Enter employee name"
                value={formData.name}
                onChange={handleChange}
                className="form-input form-input-icon"
                required
              />
            </div>
          </div>

          <div className="form-grid">

            <div className="form-group">
              <label className="form-label">Age</label>

              <div className="input-icon-wrapper">
                <Calendar size={17} className="input-icon" />

                <input
                  type="number"
                  name="age"
                  placeholder="Age"
                  min="1"
                  value={formData.age}
                  onChange={handleChange}
                  className="form-input form-input-icon"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Salary (LPA)</label>

              <div className="input-icon-wrapper">
                <Wallet size={17} className="input-icon" />

                <input
                  type="number"
                  name="salary"
                  placeholder="Example: 5.5"
                  min="0"
                  step="0.01"
                  value={formData.salary}
                  onChange={handleChange}
                  className="form-input form-input-icon"
                  required
                />
              </div>
            </div>

          </div>

          <div className="form-group">
            <label className="form-label">City</label>

            <div className="input-icon-wrapper">
              <MapPin size={18} className="input-icon" />

              <input
                type="text"
                name="city"
                placeholder="Enter city"
                value={formData.city}
                onChange={handleChange}
                className="form-input form-input-icon"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Gender</label>

            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="form-select"
              required
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <div className="form-actions">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="secondary-btn modal-action-btn"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="submit-btn modal-action-btn"
            >
              <UserPlus size={18} />
              {loading ? "Saving..." : "Add Employee"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default AddEmployee;
