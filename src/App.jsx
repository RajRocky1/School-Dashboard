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

  // State to hold the selected class
  const [selectedClass, setSelectedClass] = useState("");

  // State to hold the sort order
  const [sortOrder, setSortOrder] = useState("Original Order");

  // Get unique classes
  const classes = [
    ...new Set(students.map((student) => student.class)),
  ];

  // Filter students based on name and class
  const visibleStudents = students.filter((student) => {
    const matchesName = student.name
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesClass =
      selectedClass === "" || student.class === selectedClass;

    return matchesName && matchesClass;
  });

  // Sort from highest to lowest total
  if (sortOrder === "Highest Total First") {
    visibleStudents.sort(
      (a, b) => getTotal(b.marks) - getTotal(a.marks)
    );
  }

  // Sort from lowest to highest total
  if (sortOrder === "Lowest Total First") {
    visibleStudents.sort(
      (a, b) => getTotal(a.marks) - getTotal(b.marks)
    );
  }

  // Sort passed students first, followed by failed students
  if (sortOrder === "Pass First, Highest Total") {
    visibleStudents.sort((a, b) => {
      const resultA = getResult(a.marks);
      const resultB = getResult(b.marks);

      if (resultA !== resultB) {
        return resultA === "Pass" ? -1 : 1;
      }

      return getTotal(b.marks) - getTotal(a.marks);
    });
  }

  // Change sorting order on button click
  function changeSortOrder() {
    if (sortOrder === "Original Order") {
      setSortOrder("Highest Total First");
    } else if (sortOrder === "Highest Total First") {
      setSortOrder("Lowest Total First");
    } else if (sortOrder === "Lowest Total First") {
      setSortOrder("Pass First, Highest Total");
    } else {
      setSortOrder("Original Order");
    }
  }

  // Add a new student
  function addStudent(details) {
    const newStudent = {
      ...details,
      id: crypto.randomUUID(),
    };

    setStudents((currentStudents) => [
      ...currentStudents,
      newStudent,
    ]);

    setSearch("");
    setSelectedClass("");
    setSortOrder("Original Order");
  }

  // Delete a student
  function deleteStudent(id) {
    setStudents((currentStudents) =>
      currentStudents.filter((student) => student.id !== id)
    );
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

      <label>
        Search by Name:{" "}
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Enter a Student Name Here"
        />
      </label>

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

      <Summary
        students={visibleStudents}
        getResult={getResult}
        getTotal={getTotal}
      />

      {visibleStudents.length === 0 ? (
        <p>No students found</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>#</th>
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
              <tr
                key={student.id}
                className={getResult(student.marks).toLowerCase()}
              >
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
                  <button
                    type="button"
                    onClick={() => deleteStudent(student.id)}
                  >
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