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

    let topper = null;

    for (const student of students) {
        if (topper === null || getTotal(student.marks) > getTotal(topper.marks)) {
            topper = student;
        }
    }

    return (
        <section>
            <h2>Summary</h2>
            <p>Students shown: {students.length}</p>
            <p>Passed: {passed}</p>
            <p>Failed: {failed}</p>
            <p>Average total: {averageTotal}</p>
            <p>
                Topper: {topper ? `${topper.name} (${getTotal(topper.marks)})` : "—"}
            </p>
        </section>
    );
}

export default Summary;