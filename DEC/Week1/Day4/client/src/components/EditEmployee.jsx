
import { useEffect, useState } from "react";
import axios from "axios";

import {
  X,
  Pencil,
  User,
  Calendar,
  Wallet,
  MapPin,
} from "lucide-react";

import "../styles/Employee.css";

function EditEmployee({ employee, onEmployeeUpdated, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    salary: "",
    city: "",
    gender: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (employee) {
      setFormData({
        name: employee.name || "",
        age: employee.age ?? "",
        salary: employee.salary ?? "",
        city: employee.city || "",
        gender: employee.gender || "",
      });
    }
  }, [employee]);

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

    setLoading(true);
    setError("");

    try {
      const response = await axios.put(
        `http://127.0.0.1:8000/api/employee/edit/${employee.id}`,
        {
          ...formData,
          name: formData.name.trim(),
          age: Number(formData.age),
          salary: Number(formData.salary),
        }
      );

      if (response.data.status) {
        await onEmployeeUpdated();
        alert("Employee updated successfully!");
        onClose();
      } else {
        setError(
          response.data.message || "Employee update failed."
        );
      }
    } catch (err) {
      console.log(err.response?.data || err);

      setError(
        JSON.stringify(
          err.response?.data?.error ||
          err.response?.data?.detail ||
          err.response?.data ||
          "Unable to update employee."
        )
      );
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
              <Pencil size={23} />
            </div>

            <div>
              <h2 className="modal-title modal-title-white">
                Edit Employee
              </h2>

              <p className="modal-subtitle">
                Update employee information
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
                value={formData.name}
                onChange={handleChange}
                placeholder="Employee name"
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
                  min="0"
                  step="0.01"
                  value={formData.salary}
                  onChange={handleChange}
                  placeholder="Example: 5.5"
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
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter city"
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
              <Pencil size={18} />
              {loading ? "Updating..." : "Update Employee"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default EditEmployee;
