import { useState } from "react";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [salary, setSalary] = useState("");

  const addEmployee = () => {
    if (!name || !salary) return;
    setEmployees([...employees, { name, salary }]);
    setName("");
    setSalary("");
  };

  const deleteEmployee = (index) => {
    const updated = employees.filter((_, i) => i !== index);
    setEmployees(updated);
  };

  return (
    <div className="container">
      <h1 className="title"> Payroll Management</h1>

      {/* Input Card */}
      <div className="card">
        <h2>Add Employee</h2>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Enter Salary"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />
        <button onClick={addEmployee}>Add Employee</button>
      </div>

      {/* Table Card */}
      <div className="card">
        <h2>Employee List</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Salary</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp, index) => (
              <tr key={index}>
                <td>{emp.name}</td>
                <td>₹{emp.salary}</td>
                <td>
                  <button
                    className="delete"
                    onClick={() => deleteEmployee(index)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3 className="total">
          Total Salary: ₹
          {employees.reduce((sum, emp) => sum + Number(emp.salary), 0)}
        </h3>
      </div>
    </div>
  );
}

export default App;