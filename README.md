# 📋 Kanban Task Board

A modern, responsive Kanban board application built with vanilla JavaScript. Organize tasks with a drag-and-drop interface across To Do, In Progress, and Done columns. All data persists locally in your browser.

## ✨ Features

- **Task Management**
  - Create tasks with title and description
  - Drag & drop tasks between columns
  - Automatic persistence using localStorage
  
- **User Interface**
  - Clean, modern aesthetic with blur effects
  - Fully responsive design
  - Smooth animations and transitions
  
- **Technical**
  - Pure vanilla JavaScript (No frameworks)
  - ES6 Modules for clean code organization
  - Local storage for data persistence
  - HTML5 Drag & Drop API

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Abhay-Kushwaha/Kanban-Task-Board
```

2. Navigate to project directory:
```bash
cd Kanban-Task-Board
```

3. Open `index.html` in your browser or use a local server

## 🏗️ Project Structure

```
Kanban-Task-Board/
│
├── index.html          # Main HTML structure
├── css/
│   └── style.css      # Styling and responsiveness
└── js/
    ├── app.js         # Application entry point
    ├── dom.js         # DOM manipulation utilities
    ├── storage.js     # localStorage management
    ├── tasks.js       # Task CRUD operations
    ├── dragdrop.js    # Drag & drop functionality
    └── events.js      # Event handlers
```

## 💻 Usage

1. **Creating Tasks**
   - Fill in the task title and description
   - Click "Add Task" or press Enter

2. **Managing Tasks**
   - Drag tasks between columns
   - Tasks automatically save on any change
   - Tasks persist between page reloads

## 📱 Responsive Design

- **Desktop**: Three columns displayed side by side
- **Tablet/Mobile**: Columns stack vertically
- **All devices**: Full-width task cards and forms

## 🛠️ Technical Implementation

- **JavaScript ES6 Modules**
  - Modular code organization
  - Clean separation of concerns
  - Easy maintenance and scalability

- **LocalStorage**
  - Automatic data persistence
  - No backend required
  - Offline functionality

- **CSS Features**
  - Flexbox layout system
  - CSS Variables
  - Mobile-first responsive design
  - Backdrop filters for modern aesthetics