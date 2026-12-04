# Student Marks Dashboard

I built this dashboard using React, Vite, and JavaScript. It reads the starting marks from `src/students.json`. A student passes when they score at least 35 in every subject.

![Student Marks Dashboard showing the class summary and marks table](./dashboard.png)

## Run the project

Open a terminal in the project folder and run:

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal.

## Using the dashboard

- Search by student name or choose a class. The summary updates to show the pass count, fail count, average total, and topper for the students on screen.
- Click the sort button to cycle through highest total, lowest total, and original order.
- Use the form to add a student or the Delete button to remove one. Refreshing the page restores the original student data.