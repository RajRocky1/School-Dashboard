import data from "./students.json";

function App() {
  return (
    <div>
      <h1>Student Marks Dashboard</h1>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Class</th>
            <th>Maths</th>
            <th>Science</th>
            <th>English</th>
            <th>Social</th>
          </tr>
        </thead>

        <tbody>
          {data.students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.class}</td>
              <td>{student.marks.maths}</td>
              <td>{student.marks.science}</td>
              <td>{student.marks.english}</td>
              <td>{student.marks.social}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;