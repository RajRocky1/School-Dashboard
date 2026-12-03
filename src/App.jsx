import data from "./students.json";
import { useState } from "react";

function getTotal(marks){
  return marks.maths + marks.science + marks.english + marks.social;
}
function getPercentage(marks){
  const maxTotal = data.subjects.length * data.maxMarksPerSubject;
  const percentage = (getTotal(marks) / maxTotal) * 100;
  return percentage.toFixed(2);
}
function getResult(marks){  
  const passed = data.subjects.every(
    (subject) => marks[subject] >= data.passMarkPerSubject
  );
  return passed ? "Pass" : "Fail";
}

function App() {
  const [search, setSearch] = useState("");
  const visibleStudents = data.students.filter((student) =>
    student.name.toLowerCase().includes(search.trim().toLowerCase())
  );
  return (
    <div>
      <h1>Student Marks Dashboard</h1>
      <lable>
        Search by Name:{" "}
        <input
          type="search" value={search} onChange={(event) => setSearch(event.target.value)}  placeholder="Enter a Student Name Here"/>
      </lable>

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
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;