Student Task Manager
A clean, browser-based task manager for students — built with vanilla HTML, CSS, and JavaScript. No frameworks, no build tools, no dependencies.
Features
Add tasks with a category tag (General, Assignment, Exam, Project, Reading)
Mark tasks as complete / incomplete
Delete individual tasks
Filter by All / Pending / Completed
Clear all completed tasks at once
Live stats: total, done, pending
Tasks persist across sessions via localStorage
Fully responsive (mobile-friendly)
Folder Structure
student-task-manager/
├── index.html          ← App entry point
├── css/
│   └── style.css       ← All styles (custom properties, layout, animations)
├── js/
│   └── app.js          ← All logic (state, DOM rendering, localStorage)
└── README.md           ← This file
How to Run
Option 1 — Open directly in browser (quickest)
Download or clone this project.
Double-click index.html — it opens in your default browser.
Done.
Option 2 — VS Code Live Server (recommended for development)
Open the project folder in VS Code.
Install the Live Server extension (by Ritwick Dey).
Right-click index.html → Open with Live Server.
The app runs at http://127.0.0.1:5500.
Option 3 — Python local server
# Python 3
cd student-task-manager
python -m http.server 8080
# Open http://localhost:8080
Tech Stack
Layer
Technology
Markup
HTML5
Styles
CSS3 (custom props, flexbox, animations)
Logic
Vanilla JavaScript (ES6+)
Persistence
localStorage API
Fonts
Google Fonts (Syne + DM Sans)
Code Design Decisions
No frameworks — keeps it simple and shows you understand the fundamentals.
localStorage — tasks survive page refreshes without a backend.
Task factory function — creates structured task objects with a unique ID.
Filter state — managed in a single variable, not repeated DOM queries.
escapeHTML() — prevents XSS when rendering user input into the DOM.
Animation on delete — waits for CSS animation to finish before mutating state.
Author
Your Name — github.com/maaza4381-a11y
## Preview
![App Screenshot](screenshot.png)