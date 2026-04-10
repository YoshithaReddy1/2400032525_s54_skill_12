import React, { useState, useEffect } from "react";
import axios from "axios";

function AddStudent({ refresh, selectedStudent }) {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: ""
  });

  // 👇 Prefill form when editing
  useEffect(() => {
    if (selectedStudent) {
      setStudent(selectedStudent);
    }
  }, [selectedStudent]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (student.id) {
      // UPDATE
      axios.put(`http://localhost:8080/students/${student.id}`, student)
        .then(() => refresh());
    } else {
      // ADD
      axios.post("http://localhost:8080/students", student)
        .then(() => refresh());
    }

    setStudent({ name: "", email: "", course: "" });
  };

  return (
    <div>
      <input name="name" value={student.name} onChange={handleChange} placeholder="Name" />
      <input name="email" value={student.email} onChange={handleChange} placeholder="Email" />
      <input name="course" value={student.course} onChange={handleChange} placeholder="Course" />

      <button onClick={handleSubmit}>
        {student.id ? "Update Student" : "Add Student"}
      </button>
    </div>
  );
}

export default AddStudent;