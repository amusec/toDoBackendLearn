Create a clean, modern, responsive To-Do List web UI using HTML and CSS only (no JavaScript logic).

## Requirements:

### Layout:

* A centered container/card layout
* Input field at the top to enter a task
* "Add" button next to input
* Dropdown filter with options:

  * All
  * Completed
  * Pending
* Task list displayed below

### IMPORTANT (for JavaScript integration):

Use EXACT IDs:

* Input field → id="taskInput"
* Add button → id="addBtn"
* Task list container (ul) → id="taskList"
* Filter dropdown → id="filter"

### Task Item Design:

Each task item (li) should support:

* Task text
* A complete button (✔)
* An edit button (✏️)
* A delete button (❌)

Design it so buttons are aligned to the right of each task.

### Styling:

* Clean modern UI (like productivity apps)
* Rounded corners, soft shadows
* Good spacing and padding
* Hover effects on buttons
* Responsive for mobile and desktop

### Extra UI Details:

* Completed tasks should support a "line-through" style (CSS class optional)
* Smooth transitions (optional but preferred)

### Output:

* Provide full HTML + CSS code in one file
* Do NOT include JavaScript logic

The UI should be ready so that JavaScript can dynamically insert <li> items inside the ul#taskList.
