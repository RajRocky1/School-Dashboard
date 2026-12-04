function AddStudentForm({ classes, subjects, maxMark, onAdd }) {
    return (
        <form onSubmit={(event) => {
            event.preventDefault();

            const form = event.currentTarget;
            const values = new FormData(form);
            const name = values.get("name").trim();

            if (name === "") {
                alert("Please enter a student name.");
                return;
            }

            const marks = {};
            for (const subject of subjects) {
                marks[subject] = Number(values.get(subject));
            }

            onAdd({ name, class: values.get("class"), marks });
            form.reset();
        }}>
            <h2>Add student</h2>

            <label>
                Student name
                <input type="text" name="name" required />
            </label>

            <label>
                Student class
                <select name="class" defaultValue="" required>
                    <option value="" disabled>Select a class</option>
                    {classes.map((className) => (
                        <option key={className} value={className}>
                            {className}
                        </option>
                    ))}
                </select>
            </label>

            {subjects.map((subject) => (
                <label key={subject}>
                    {subject}
                    <input type="number" name={subject} min="0" max={maxMark} required />
                </label>
            ))}

            <button type="submit">Add student</button>
        </form>
    );
}

export default AddStudentForm;