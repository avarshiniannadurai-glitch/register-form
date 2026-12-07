
import { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Student() {
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] =
    useState("Computer Science");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div>
      <Navbar />

      <main className="form-container" id="register">
        <h2>Student Registration Form</h2>

        <form onSubmit={handleSubmit}>
          <label>Student Name</label>
          <input
            type="text"
            placeholder="Enter full name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setSubmitted(false);
            }}
            required
          />

          <label>Register Number</label>
          <input
            type="text"
            placeholder="Eg: 24CS101"
            value={rollNo}
            onChange={(e) => {
              setRollNo(e.target.value);
              setSubmitted(false);
            }}
            required
          />

          <label>Email ID</label>
          <input
            type="email"
            placeholder="student@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setSubmitted(false);
            }}
            required
          />

          <label>Department</label>
          <select
            value={department}
            onChange={(e) => {
              setDepartment(e.target.value);
              setSubmitted(false);
            }}
          >
            <option>Computer Science</option>
            <option>Information Technology</option>
            <option>Electronics</option>
            <option>Mechanical</option>
          </select>

          <button type="submit">
            Register Student
          </button>
        </form>

        {submitted && (
          <div className="success">
            <h3>Registration Successful!</h3>
            <p>Name: {name}</p>
            <p>Roll No: {rollNo}</p>
            <p>Email: {email}</p>
            <p>Department: {department}</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Student;
