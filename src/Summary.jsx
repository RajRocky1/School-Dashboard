function Summary({ students, getResult, getTotal }) {
    const passed = students.filter(
        (student) => getResult(student.marks) === "Pass"
    ).length;

    const failed = students.length - passed;
    const sum = students.reduce((sumSoFar, student) => {
        return sumSoFar + getTotal(student.marks);
    }, 0);

    const averageTotal = students.length > 0
        ? (sum / students.length).toFixed(2)
        : "—";

    return (
        <section>
            <h2>Summary</h2>
            <p>Students shown: {students.length}</p>
            <p>Passed: {passed}</p>
            <p>Failed: {failed}</p>
            <p>Average total: {averageTotal}</p>
        </section>
    );
}

export default Summary;