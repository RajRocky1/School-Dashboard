# My learning notes


# answers in my own words for questions listed in Brief.md
# 1. What is `useState`, and why can't I just change a normal variable?
=> useState is a React Hook that stores a component data - whenever the data get changed react re renders it.
why can't I just change a normal variable because - normal variable's value resets on every re-render , a change of data in normal variable does not trigger a re-render, it will only gets updated in memory
# code :
const [sortOrder, setSortOrder] = useState("Original Order");

function changeSortOrder() {
  # Updating state schedules a re-render with the new sortOrder
  setSortOrder("Highest total first");
}

# 2. What does `.map()` do, and why does each item need a `key`?
=> .map() will returns a new array without changing the original array usually in JSX  format.
and each item will be rendred , so react need a 'key prop' element because react can uniquely identify each item like - which is changes, updated, added or removed.

# code :
{visibleStudents.map((student, index) => (
  <tr key={student.id} className={getResult(student.marks).toLowerCase()}>
    <td>{index + 1}</td>
    <td>{student.name}</td>
    <td>{getTotal(student.marks)}</td>
  </tr>
))}

# in my code - student.id is a key 


#  3. What is the difference between `.filter()` and `.sort()`, and which one changes the original array?
=> the main difference between .filter() and .sort() is -
.filter() = will select a subset of array elements which satisfies the conditions and returns a new array
# In my code:
# .filter() creates a new array of matching students without changing 'students'
const visibleStudents = students.filter((student) => {
  const matchesName = student.name.toLowerCase().includes(search.trim().toLowerCase());
  const matchesClass = selectedClass === "" || student.class === selectedClass;

  return matchesName && matchesClass;
});

# .sort() reorders and changes 'visibleStudents'  
if (sortOrder === "Highest total first") {
  visibleStudents.sort((a, b) => getTotal(b.marks) - getTotal(a.marks));
}

# 4. Why shouldn't I use `array.push()` on state? What do I do instead?
=> we cant use 'array.push' because it will modifies the original array, if we do so - when the array gets changed items in the array will get changed but the memory reerence will stay same - so it may not trigger a re -render 

instead we can use spread operator -"..." this will create a new copy  of array, plus new items and passes to state setter function

# code: 
function addStudent(details) {
  const newStudent = { ...details, id: crypto.randomUUID() }; -> this ... will create a new array

# Creates a new array with all currentStudents followed by newStudent
  setStudents((currentStudents) => [...currentStudents, newStudent]);
  setSearch("");
  setSelectedClass("");
  setSortOrder("Original order");
}

#  5. What are props? Give an example from your code.
=> Props are short from of properties which are arguments passed from parent component to child component, and these props are read-only inside the child component

# in my code :  App.jsx is a parent component and passes props to child component AddStudentForm
<AddStudentForm
  classes={classes}
  subjects={data.subjects}
  maxMark={data.maxMarksPerSubject}
  onAdd={addStudent} 
/>

# child component AddStudentForm 
function AddStudentForm({ classes, subjects, maxMark, onAdd }) { : these are props got from parent component
}

# 6. One thing that confused you, and how you figured it out.
=> one major thing is - the percentage column showed NaN% , 
at that time im really unaware of what is NaN - and i figured it - its Not a Number..
then i got to know whats im doing wrong, i was taking it from the student marks then i changed it to data.maxMarksPerSubject. then it get resolved.