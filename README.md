[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/YHSq4TPZ)
# To-Do App – Preliminary Assignment Submission
![App Showcase](./public/mock_design.png)
Smart, simple to-do app built with React + TypeScript and Chakra UI. Create, edit, complete, and delete tasks with priority tags, due dates, and optional notes; view by All, Priority, Dates, or Status. Dark/light mode and localStorage persistence keep it fast, clean, and ready to use across sessions.

## 🚀 Project Setup & Usage
**How to install and run your project:**  
- Run `npm install` to install all required dependencies  
- To run in development mode, run `npm run dev`
- To build, run `npm run build` then `npm run preview` 

## 🔗 Deployed Web URL or APK file
https://todo-app-jade-tau-87.vercel.app/ 


## 🎥 Demo Video
**Demo video link (≤ 2 minutes):**  
📌 **Video Upload Guideline:** when uploading your demo video to YouTube, please set the visibility to **Unlisted**.  
- “Unlisted” videos can only be viewed by users who have the link.  
- The video will not appear in search results or on your channel.  
- Share the link in your README so mentors can access it.  

✍️ [Paste your video link here]


## 💻 Project Introduction

### a. Overview
a. Overview
Task Management Solution is a smart and simple to-do list app for everyday productivity. Create tasks with a clear title, set a priority (low/medium/high/urgent), assign a due date (easy date picker, displayed as DD/MM/YY), and add optional notes. Tasks are presented in an intuitive list with compact tags that highlight priority and due date at a glance. Completing a task is as easy as ticking a checkbox. A one-click dark/light mode toggle keeps the interface comfortable in any environment.

### b. Key Features & Function Manual

- CRUD Tasks – Create, edit, delete, and mark tasks with basic properties such as title, priority, due date, and note.
  - Priority Tags – Low / Medium / High / Urgent rendered as tags.
  - Due Date – Users can select a due date for their tasks
  - Notes – Users can write an optional note / description for each task.
- Views
  - All – Everything in one place.
  - By Priority – Grouped sections for Low/Medium/High/Urgent.
  - By Dates – Grouped by date sections.
  - By Status – Completed vs Not Completed (also a grouped status view).
- Theme Toggle – Users can change the UI theme via a theme toggle to change to dark / light mode.
- Persistence – All tasks and its properties are saved to local storage and retrieved after reload, ensuring users can still retain their data after closing the tab.

### c. Unique Features (What’s special about this app?) 

- Clean, distraction-free UI with intuitive grouping by priority, date, and status.
- Instant theme switching (dark/light) for comfort and readability.
- Data persistence using localStorage which is fast and reliable for a personal to-do.
  
### d. Technology Stack and Implementation Methods

- Build Tool: Vite
- Language: TypeScript
- UI Library: Chakra UI
- Hosting / Deployment: Vercel 

### e. Service Architecture & Database structure (when used)
- Architecture: Client-only SPA; no backend server.
- Storage: Browser localStorage (key: todos).

## 🧠 Reflection

### a. If you had more time, what would you expand?
- Drag & drop status board – so that users can simply move tasks across statuses (not completed, in progress, and completed) visually (Kanban board style).
- Google Calendar integration – The app will integrates Google Calendar to make API requests to create calendar events or reminders to user's Google Calendar.  

### b. If you integrate AI APIs more for your app, what would you do?
- Auto-generate subtasks from a title – Users can simply type the title of task or some context information. There will be a 'Generate subtasks' button which will calls OpenAI API and returns the broken down tasks into the notes section of the todo. This allows the users to effectively break down large/overwhelming tasks into actionable steps to encourage getting started.


## ✅ Checklist
- [x] Code runs without errors  
- [x] All required features implemented (add/edit/delete/complete tasks)  
- [x] All ✍️ sections are filled  
