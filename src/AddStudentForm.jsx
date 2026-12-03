function AddStudentForm({ classes, subjects, maxMark }) {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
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
    </form>
  );
}

export default AddStudentForm;