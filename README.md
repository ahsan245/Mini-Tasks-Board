# ✅ Task Manager App  

A simple **Angular standalone components project** demonstrating the use of **signals**, **effects**, **two-way binding**, and **event emitters**.  

This project allows you to create, view, update, and delete tasks with a popup notification when a task is added successfully.  

---

## 🚀 Features  

- **Add new tasks** with a title and description.  
- **List all tasks** with dynamic styling:  
  - If status = `done`, the title is shown with a strikethrough.  
- **View task details** in a separate component.  
- **Delete tasks** individually.  
- **Reactive state management** using Angular **Signals**.  
- **Popup notification** (toast) when a new task is added successfully (powered by `effect`).  
- **Standalone Components** (no `declarations` needed).  
- Uses **EventEmitter** for communication between components.  

---

## 🏗️ Project Structure  


✨ Usage

Enter a task title and description in the form.

Click Add → Task gets added to the list.

Click on a task to view details.

Click Delete to remove a task.

When a task is added, a popup message Task added successfully! appears.

🧩 Tech Stack

Angular 16+ (Standalone Components)

Signals + Effects for reactivity

FormsModule for template-driven forms

TypeScript

🎯 Future Improvements

Add task editing

Add filters (show only completed/pending tasks)

Persist tasks to localStorage or a backend API
