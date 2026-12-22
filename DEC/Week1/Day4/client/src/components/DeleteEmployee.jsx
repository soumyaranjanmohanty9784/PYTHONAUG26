
import { useState } from "react";
import axios from "axios";
import { Trash2, X, AlertTriangle } from "lucide-react";
import "../styles/Employee.css";

function DeleteEmployee({
  employee,
  onEmployeeDeleted,
  onClose,
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    if (loading) return;

    try {
      setLoading(true);
      setError("");

      const response = await axios.delete(
        `http://127.0.0.1:8000/api/employee/delete/${employee.id}`
      );

      if (response.data.status) {
        await onEmployeeDeleted();
        onClose();
      } else {
        setError(
          response.data.message || "Unable to delete employee."
        );
      }
    } catch (err) {
      console.log("Delete Error:", err.response?.data || err);

      setError(
        err.response?.data?.message ||
        err.response?.data?.detail ||
        "Unable to delete employee."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box delete-modal">

        <div className="delete-icon">
          <AlertTriangle size={30} />
        </div>

        <h2 className="modal-title text-center">
          Delete Employee?
        </h2>

        <p className="delete-message">
          Are you sure you want to delete{" "}
          <strong>{employee?.name}</strong>?
          This action cannot be undone.
        </p>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        <div className="form-actions">

          <button
            type="button"
            className="secondary-btn"
            onClick={onClose}
            disabled={loading}
          >
            <X size={16} />
            Cancel
          </button>

          <button
            type="button"
            className="confirm-delete-btn"
            onClick={handleDelete}
            disabled={loading}
          >
            <Trash2 size={16} />
            {loading ? "Deleting..." : "Delete"}
          </button>

        </div>

      </div>
    </div>
  );
}

export default DeleteEmployee;
