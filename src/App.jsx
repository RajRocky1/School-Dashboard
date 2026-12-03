import data from "./students.json";

function App() {
  const firstStudent = data.students[0];

  return (
    <div>
      <h1>Student Marks Dashboard</h1>
      <p>{firstStudent.name}</p>
    </div>
  );
}

export default App;