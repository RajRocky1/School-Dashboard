function Summary({ students, getResult }) {
  const passed = students.filter(
    (student) => getResult(student.marks) === "Pass"
  ).length;

  const failed = students.length - passed;

  return (
    <section>
      <h2>Summary</h2>
      <p>Students shown: {students.length}</p>
      <p>Passed: {passed}</p>
      <p>Failed: {failed}</p>
    </section>
  );
}

export default Summary;