
import { useEffect, useState } from "react";
import axios from "axios";

import {
  UsersRound,
  Plus,
  Search,
  Pencil,
  Trash2,
  Users,
  RefreshCw,
} from "lucide-react";
import "../styles/Employee.css";

import AddEmployee from "./AddEmployee";
import EditEmployee from "./EditEmployee";
import DeleteEmployee from "./DeleteEmployee";

function EmployeeList() {
  const baseUrl = import.meta.env.VITE_BASE_URL;

  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  const [totalCount, setTotalCount] = useState(0);

  const [totalEmployees, setTotalEmployees] = useState(0);
  const [maleCount, setMaleCount] = useState(0);
  const [femaleCount, setFemaleCount] = useState(0);
  const [otherCount, setOtherCount] = useState(0);

  const limit = 10;

  // GET EMPLOYEES
  const getEmployees = async (
    append = false,
    currentOffset = 0,
    searchValue = search
  ) => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `${baseUrl}/employee/get`,
        {
          params: {
            limit,
            offset: currentOffset,
            search: searchValue,
          },
        }
      );

      if (response.data.status) {
        const newEmployees = response.data.data || [];

        setEmployees((prev) =>
          append ? [...prev, ...newEmployees] : newEmployees
        );

        // SEARCH RESULT COUNT
        setTotalCount(response.data.total || 0);

        // FULL DATABASE STATISTICS
        setTotalEmployees(response.data.total_employees || 0);
        setMaleCount(response.data.male || 0);
        setFemaleCount(response.data.female || 0);
        setOtherCount(response.data.other || 0);

        // SHOW MORE CONDITION
        setHasMore(
          currentOffset + newEmployees.length <
            (response.data.total || 0)
        );

        setOffset(currentOffset);
      } else {
        setError(
          response.data.message || "Unable to load employees"
        );
      }
    } catch (err) {
      console.error("GET ERROR:", err);
      setError("Failed to fetch employees. Check your API.");
    } finally {
      setLoading(false);
    }
  };

  // INITIAL LOAD AND SEARCH
  useEffect(() => {
    const timer = setTimeout(() => {
      setOffset(0);
      getEmployees(false, 0, search);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  // REFRESH AFTER ADD / EDIT / DELETE
  const handleEmployeeAdded = async () => {
    setOffset(0);
    await getEmployees(false, 0, search);
  };

  // SHOW MORE
  const handleShowMore = async () => {
    const nextOffset = offset + limit;
    await getEmployees(true, nextOffset, search);
  };

  // EDIT EMPLOYEE
  const handleEdit = (employee) => {
    setSelectedEmployee(employee);
    setShowEdit(true);
  };

  // DELETE EMPLOYEE
  const handleDelete = (employee) => {
    setSelectedEmployee(employee);
    setShowDelete(true);
  };

  return (
    <div className="employee-page">
      <div className="employee-container">

        {/* HEADER */}
        <div className="employee-header">
          <div>
            <h1 className="employee-heading">
              Employee Management
            </h1>

            <p className="employee-subheading">
              Manage all your employees in one place.
            </p>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="primary-btn"
          >
            <Plus size={20} />
            Add Employee
          </button>
        </div>

        {/* STATISTICS */}
        <div className="stats-grid">

          <div className="stats-card">
            <div className="stats-content">
              <div>
                <p className="stats-title">Total Employees</p>
                <h2 className="stats-value">{totalEmployees}</h2>
              </div>

              <div className="stats-icon stats-icon-indigo">
                <UsersRound size={25} />
              </div>
            </div>
          </div>

          <div className="stats-card">
            <div className="stats-content">
              <div>
                <p className="stats-title">Male Employees</p>
                <h2 className="stats-value">{maleCount}</h2>
              </div>

              <div className="stats-icon stats-icon-blue">
                <Users size={25} />
              </div>
            </div>
          </div>

          <div className="stats-card">
            <div className="stats-content">
              <div>
                <p className="stats-title">Female Employees</p>
                <h2 className="stats-value">{femaleCount}</h2>
              </div>

              <div className="stats-icon stats-icon-pink">
                <UsersRound size={25} />
              </div>
            </div>
          </div>

          <div className="stats-card">
            <div className="stats-content">
              <div>
                <p className="stats-title">Other Employees</p>
                <h2 className="stats-value">{otherCount}</h2>
              </div>

              <div className="stats-icon stats-icon-orange">
                <Users size={25} />
              </div>
            </div>
          </div>

        </div>

        {/* EMPLOYEE TABLE */}
        <div className="employee-table-card">

          {/* TABLE HEADER */}
          <div className="employee-toolbar">

            <div>
              <h2 className="table-heading">
                Employee List
              </h2>

              <p className="employee-subheading">
                Search all registered employees
              </p>
            </div>

            {/* SEARCH */}
            <div className="search-wrapper">
              <Search size={19} className="search-icon" />

              <input
                type="text"
                placeholder="Search by ID, name, city or gender..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="employee-search"
              />
            </div>

          </div>

          {/* ERROR */}
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {/* TABLE */}
          <div className="table-wrapper">

            <table className="employee-table">

              <thead>
                <tr>
                  <th className="employee-th">ID</th>
                  <th className="employee-th">Employee</th>
                  <th className="employee-th">Age</th>
                  <th className="employee-th">Salary</th>
                  <th className="employee-th">City</th>
                  <th className="employee-th">Gender</th>
                  <th className="employee-th text-center">Actions</th>
                </tr>
              </thead>

              <tbody>

                {employees.map((employee) => (
                  <tr key={employee.id} className="employee-row">

                    <td className="employee-td">
                      #{employee.id}
                    </td>

                    <td className="employee-td">
                      <div className="employee-info">

                        <div className="employee-avatar">
                          {employee.name?.charAt(0)}
                        </div>

                        <span className="employee-name">
                          {employee.name}
                        </span>

                      </div>
                    </td>

                    <td className="employee-td">
                      {employee.age}
                    </td>

                    {/* SALARY IN LPA */}
                    <td className="employee-td salary-text">
                      {Number(employee.salary).toFixed(2)} LPA
                    </td>

                    <td className="employee-td">
                      {employee.city}
                    </td>

                    <td className="employee-td">
                      <span
                        className={`gender-badge ${
                          employee.gender?.toLowerCase() === "male"
                            ? "gender-male"
                            : employee.gender?.toLowerCase() === "female"
                            ? "gender-female"
                            : "gender-other"
                        }`}
                      >
                        {employee.gender}
                      </span>
                    </td>

                    {/* ACTIONS */}
                    <td className="employee-td">
                      <div className="employee-actions">

                        <button
                          onClick={() => handleEdit(employee)}
                          title="Edit Employee"
                          className="edit-btn"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(employee)}
                          title="Delete Employee"
                          className="delete-btn"
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

                {/* NO DATA */}
                {!loading && employees.length === 0 && (
                  <tr>
                    <td colSpan="7" className="empty-state">
                      <Users size={40} className="empty-icon" />

                      <p className="empty-title">
                        No employees found
                      </p>

                      <p className="empty-description">
                        Try another search or add a new employee.
                      </p>
                    </td>
                  </tr>
                )}

                {/* LOADING */}
                {loading && (
                  <tr>
                    <td colSpan="7" className="loading-text">
                      Loading employees...
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

          {/* PAGINATION FOOTER */}
          <div className="pagination-area">

            <p className="pagination-text">
              Showing {employees.length} of {totalCount} matching employees
            </p>

            <div className="pagination-actions">

              {/* REFRESH */}
              <button
                onClick={() => getEmployees(false, 0, search)}
                disabled={loading}
                className="refresh-btn"
              >
                <RefreshCw size={16} />
                Refresh
              </button>

              {/* SHOW MORE */}
              {hasMore && (
                <button
                  onClick={handleShowMore}
                  disabled={loading}
                  className="show-more-btn"
                >
                  {loading ? "Loading..." : "Show More"}
                </button>
              )}

            </div>

          </div>

        </div>

      </div>

      {/* ADD EMPLOYEE MODAL */}
      {showForm && (
        <AddEmployee
          onEmployeeAdded={handleEmployeeAdded}
          onClose={() => setShowForm(false)}
        />
      )}

      {/* EDIT EMPLOYEE MODAL */}
      {showEdit && selectedEmployee && (
        <EditEmployee
          employee={selectedEmployee}
          onEmployeeUpdated={handleEmployeeAdded}
          onClose={() => {
            setShowEdit(false);
            setSelectedEmployee(null);
          }}
        />
      )}

      {/* DELETE EMPLOYEE MODAL */}
      {showDelete && selectedEmployee && (
        <DeleteEmployee
          employee={selectedEmployee}
          onEmployeeDeleted={handleEmployeeAdded}
          onClose={() => {
            setShowDelete(false);
            setSelectedEmployee(null);
          }}
        />
      )}

    </div>
  );
}

export default EmployeeList;
