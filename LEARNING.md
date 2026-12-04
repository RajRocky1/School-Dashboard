# My learning notes

##  How I display the student names?
i displayed student list using .map()
where it creates a new array of student list, and hands it to react to render the student list .

## why key = id 
Because name might not be unique but ids be unique so i used it as a key to render the student list 

## ##  What is useState, and why did I use it for search?
I used 'useState' to hold the value typed in search bar. When I type 'Name', the setSearch() executes and React renders the component again. Then filter() use the same text to display matching results. 
if i use normal variable , it wouldn’t tell React to update the table.