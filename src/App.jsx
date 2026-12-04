import AddStudentForm from "./AddStudentForm";
import Summary from "./Summary";
import data from "./students.json";
import { useState } from "react";

function getTotal(marks) {
  return marks.maths + marks.science + marks.english + marks.social;
}
function getPercentage(marks) {
  const maxTotal = data.subjects.length * data.maxMarksPerSubject;
  const percentage = (getTotal(marks) / maxTotal) * 100;
  return percentage.toFixed(2);
}
function getResult(marks) {
  const passed = data.subjects.every(
    (subject) => marks[subject] >= data.passMarkPerSubject
  );
  return passed ? "Pass" : "Fail";
}

function App() {
  const [students, setStudents] = useState(data.students);
  // State to hold the search query
  const [search, setSearch] = useState("");

  // State to hold the selected class for filtering
  const [selectedClass, setSelectedClass] = useState("");


  const [sortOrder, setSortOrder] = useState("Original Order"); // State to hold the sort order

  // Get unique classes from the student data
  const classes = [...new Set(data.students.map((student) => student.class))];

  // Filter students based on search query and selected class
  const visibleStudents = students.filter((student) => {
    const matchesName = student.name.toLowerCase().includes(search.trim().toLowerCase());
    const matchesClass = selectedClass === "" || student.class === selectedClass;

    return matchesName && matchesClass;
  });

  if (sortOrder === "Highest total first") {
    visibleStudents.sort((a, b) => getTotal(b.marks) - getTotal(a.marks));
  }

  if (sortOrder === "Lowest total first") {
    visibleStudents.sort((a, b) => getTotal(a.marks) - getTotal(b.marks));
  }

  function addStudent(details) {
    const newStudent = { ...details, id: crypto.randomUUID() };

    setStudents((currentStudents) => [...currentStudents, newStudent]);
    setSearch("");
    setSelectedClass("");
    setSortOrder("Original order");
  }
  function addStudent(details) {
    const newStudent = { ...details, id: crypto.randomUUID() };
    setStudents((currentStudents) => [...currentStudents, newStudent]);
  }

  function deleteStudent(id) {
    setStudents((currentStudents) =>
      currentStudents.filter((student) => student.id !== id)
    );
  }

  function changeSortOrder() {
    if (sortOrder === "Original order") {
      setSortOrder("Highest total first");
    } else if (sortOrder === "Highest total first") {
      setSortOrder("Lowest total first");
    } else {
      setSortOrder("Original order");
    }
  }
  return (
    <div>
      <h1>Student Marks Dashboard</h1>
      <AddStudentForm
        classes={classes}
        subjects={data.subjects}
        maxMark={data.maxMarksPerSubject}
        onAdd={addStudent}
      />
      <lable>
        Search by Name:{" "}
        <input
          type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Enter a Student Name Here" />
      </lable>

      <label>
        Class{" "}
        <select
          value={selectedClass}
          onChange={(event) => setSelectedClass(event.target.value)}
        >
          <option value="">All classes</option>
          {classes.map((className) => (
            <option key={className} value={className}>
              {className}
            </option>
          ))}
        </select>
      </label>

      <button type="button" onClick={changeSortOrder}>
        Sort: {sortOrder}
      </button>

      <Summary students={visibleStudents} getResult={getResult} getTotal={getTotal} />

      {visibleStudents.length === 0 ? (
        <p>No students found</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Class</th>
              <th>Maths</th>
              <th>Science</th>
              <th>English</th>
              <th>Social</th>
              <th>Total</th>
              <th>Percentage</th>
              <th>Result</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {visibleStudents.map((student, index) => (
              <tr key={student.id} className={getResult(student.marks).toLowerCase()}>
                <td>{index + 1}</td>
                <td>{student.name}</td>
                <td>{student.class}</td>
                <td>{student.marks.maths}</td>
                <td>{student.marks.science}</td>
                <td>{student.marks.english}</td>
                <td>{student.marks.social}</td>
                <td>{getTotal(student.marks)}</td>
                <td>{getPercentage(student.marks)}%</td>
                <td>{getResult(student.marks)}</td>
                <td>
                  <button type="button" onClick={() => deleteStudent(student.id)}>
                    Delete
                  </button>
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