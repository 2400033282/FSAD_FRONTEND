import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [careers, setCareers] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    salary: "",
    skills: ""
  });

  // GET all careers
  const fetchCareers = async () => {
    try {
      const response = await fetch("http://localhost:8088/careers");
      const data = await response.json();
      setCareers(data);
    } catch (error) {
      console.error("Error fetching careers:", error);
    }
  };

  useEffect(() => {
    fetchCareers();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Add career
  const addCareer = async () => {
    try {
      const response = await fetch("http://localhost:8088/careers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      if (response.ok) {
        alert("Career added successfully!");
        setForm({
          title: "",
          description: "",
          salary: "",
          skills: ""
        });
        fetchCareers();
      } else {
        alert("Failed to add career");
      }
    } catch (error) {
      console.error("Error adding career:", error);
    }
  };

  // Delete career
  const deleteCareer = async (id) => {
    try {
      const response = await fetch(`http://localhost:8088/careers/${id}`, {
        method: "DELETE"
      });

      if (response.ok) {
        alert("Career deleted!");
        fetchCareers();
      } else {
        alert("Delete failed");
      }
    } catch (error) {
      console.error("Error deleting career:", error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Career Guidance Platform</h1>

      <h2>Add Career</h2>
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="text"
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="number"
        name="salary"
        placeholder="Salary"
        value={form.salary}
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="text"
        name="skills"
        placeholder="Skills"
        value={form.skills}
        onChange={handleChange}
      />
      <br /><br />

      <button onClick={addCareer}>Add Career</button>

      <hr />

      <h2>All Careers</h2>
      {careers.length === 0 ? (
        <p>No careers found</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Description</th>
              <th>Salary</th>
              <th>Skills</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {careers.map((career) => (
              <tr key={career.id}>
                <td>{career.id}</td>
                <td>{career.title}</td>
                <td>{career.description}</td>
                <td>{career.salary}</td>
                <td>{career.skills}</td>
                <td>
                  <button onClick={() => deleteCareer(career.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;