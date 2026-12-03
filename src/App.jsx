import data from "./students.json";

function App() {
  return (
    <div>
      <h1>Student Marks Dashboard</h1>

      <ul>
        {data.students.map((student) => (
          <li key={student.id}>{student.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;