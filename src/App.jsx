import data from "./students.json";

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

  return (
    <div>
      <h1>Student Marks Dashboard</h1>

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
          {data.students.map((student, index) => (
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