import { useEffect, useState } from "react";
const API = "http://localhost:5000";
function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ rollNo: "", name: "", age: "", branch: "" });
  const [message, setMessage] = useState("");
  const loadStudents = async () => {
    try { const response = await fetch(`${API}/students`); setStudents(await response.json()); }
    catch { setMessage("Backend connection failed"); }
  };
  useEffect(() => { loadStudents(); }, []);
  const addStudent = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API}/students`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, age: Number(form.age) }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setForm({ rollNo: "", name: "", age: "", branch: "" });
      setMessage("Student added successfully");
      loadStudents();
    } catch (error) { setMessage(error.message); }
  };
  const deleteStudent = async (id) => {
    const response = await fetch(`${API}/students/${id}`, { method: "DELETE" });
    const data = await response.json();
    setMessage(data.message || "Delete completed");
    loadStudents();
  };
  return <div className="app"><header><h1>Student Management System</h1><p>MERN Stack Project</p></header><main>
    <section className="card"><h2>Add Student</h2><form className="student-form" onSubmit={addStudent}>
      <input name="rollNo" placeholder="Roll Number" value={form.rollNo} onChange={e => setForm({ ...form, rollNo: e.target.value })} required />
      <input name="name" placeholder="Student Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
      <input name="age" type="number" placeholder="Age" value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} required />
      <input name="branch" placeholder="Branch" value={form.branch} onChange={e => setForm({ ...form, branch: e.target.value })} required />
      <button type="submit">Add Student</button></form>{message && <p className="message">{message}</p>}</section>
    <section className="card"><h2>Student List</h2><table><thead><tr><th>Roll No</th><th>Name</th><th>Age</th><th>Branch</th><th>Action</th></tr></thead><tbody>
      {students.map(student => <tr key={student._id}><td>{student.rollNo}</td><td>{student.name}</td><td>{student.age}</td><td>{student.branch}</td><td><button className="delete" onClick={() => deleteStudent(student._id)}>Delete</button></td></tr>)}
      {students.length === 0 && <tr><td colSpan="5">No students found.</td></tr>}
    </tbody></table></section></main></div>;
}
export default App;
