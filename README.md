# 🌲 Forest Task Manager

A modern, responsive Task Manager Web App with a unique forest/tree growth theme where tasks visually resemble a growing ecosystem.

## 🎨 Features

### Core Concept
- **Forest Theme**: Manage tasks like growing a forest
- **Visual Tree Growth**: Each task progresses through growth stages
  - 🌱 Seed → Pending
  - 🌿 Small Plant → In Progress
  - 🌳 Full Tree → Completed
  - 🍂 Dry Tree → Overdue

### Task Management
- ✅ Create, edit, and delete tasks
- 📊 Task fields: Title, Description, Priority, Deadline, Status
- 👥 Assign multiple team members to tasks
- 🏷️ Priority system (Low, Medium, High) with visual indicators
- 📅 Deadline management with countdown timers
- 🎯 Overdue task highlighting

### Dashboard Features
- 📈 Forest overview with task statistics
- 🔍 Advanced filtering:
  - By priority (High, Medium, Low)
  - By status (Pending, In Progress, Completed)
  - By assigned user
- 📊 Grid and List view modes
- 👤 Team member management
- 🌙 Dark mode / Light mode toggle
- 💾 Persistent storage with localStorage

### Animations & UX
- 🌱 Smooth tree growth animations
- ✨ Pulse effects for high-priority tasks
- 🎭 Hover effects and transitions
- 📱 Fully responsive design
- ♿ Accessible components

## 🛠️ Tech Stack

- **Frontend**: React 18+
- **Styling**: Tailwind CSS 3
- **State Management**: React Context API + Hooks
- **Icons**: React Icons
- **UUID Generation**: uuid library
- **Persistence**: Browser localStorage

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## 🚀 Installation & Setup

### 1. Navigate to the project directory
```bash
cd d:\yawnophile
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm start
```

The app will automatically open in your default browser at `http://localhost:3000`

## 📁 Project Structure

```
src/
├── components/
│   ├── ForestDashboard.js      # Main dashboard component
│   ├── TaskCard.js              # Individual task card with tree visualization
│   ├── TaskForm.js              # Modal form for creating/editing tasks
│   ├── TreeVisualization.js     # Tree emoji and animation component
│   └── TeamManager.js           # Team member management modal
├── context/
│   └── TaskContext.js           # React Context for state management
├── utils/
│   └── treeUtils.js             # Utility functions for tree logic and helpers
├── App.js                       # Main app component
├── index.js                     # React entry point
└── index.css                    # Tailwind CSS and custom styles
```

## 🎯 How to Use

### Create a Task
1. Click the **"+ New Task"** button in the header
2. Fill in the task details:
   - Title (required)
   - Description (optional)
   - Priority level
   - Status
   - Deadline (required)
   - Assign team members (optional)
3. Click **"🌱 Create Task"**

### Manage Tasks
- **View Details**: Click "Details" on any task card
- **Change Status**: Click the circle icon on the task to cycle through statuses (Pending → In Progress → Completed)
- **Edit Task**: Click the "Edit" button to modify task details
- **Delete Task**: Click "Delete" and confirm

### Team Management
1. Click the **"👥 Team Members"** button in the header
2. **Add Member**: Enter name, select avatar color, click "Add Member"
3. **Remove Member**: Click the trash icon next to a member's name
4. **Assign Tasks**: Open task form and select team members to assign

### Filtering & Sorting
- Use the filter dropdowns to view tasks by:
  - Priority (High, Medium, Low)
  - Status (Pending, In Progress, Completed)
  - Assigned team members
- Toggle between **Grid** and **List** views

### Dark Mode
- Click the **☀️/🌙** button in the header to toggle dark mode
- Your preference is automatically saved

### Visual Indicators
- **Priority Colors**:
  - 🔴 High priority: Red glow (pulses)
  - 🟡 Medium priority: Yellow highlight
  - 🟢 Low priority: Green calm tone

- **Tree Growth**:
  - Tree emoji changes as task progresses
  - Overdue tasks show as 🍂 withering tree
  - Completed tasks have ✨ sparkles

## 💾 Data Persistence

All data is automatically saved to your browser's localStorage:
- Tasks are saved whenever created, updated, or deleted
- Team member information is preserved
- Dark mode preference is remembered

**Note**: Data is stored locally in your browser. Clearing browser data will erase tasks.

## 🎨 Customization

### Colors
Modify `tailwind.config.js` to customize the color scheme:
- Forest greens
- Wood browns
- Leaf colors

### Animations
Edit animation keyframes in `tailwind.config.js` or `src/index.css`:
- `animate-grow`: Task creation animation
- `animate-sway`: In-progress task swaying
- `animate-pulse-glow`: High-priority task pulse

## 🚀 Build for Production

```bash
npm run build
```

Creates an optimized production build in the `build/` folder.

## 📦 Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from create-react-app (one-way operation)

## 🎓 Key Components Explained

### TaskCard
Displays individual tasks with:
- Tree visualization emoji
- Priority and status badges
- Deadline countdown
- Team member avatars
- Quick actions (edit, delete, toggle details)

### TaskForm
Modal form with fields for:
- Task title and description
- Priority selection
- Status management
- Deadline picker
- Team member assignment with checkbox list

### TreeVisualization
SVG/emoji-based tree rendering that:
- Changes emoji based on task status
- Applies animations based on status and priority
- Shows glow effects for high-priority tasks
- Displays completion sparkles

### ForestDashboard
Main dashboard featuring:
- Header with stats and controls
- Task statistics cards
- Advanced filtering options
- Responsive grid/list layout
- Dark mode toggle

### TaskContext
Centralized state management providing:
- CRUD operations for tasks
- Team member management
- Filter state
- Dark mode preference
- localStorage persistence

## 🌳 Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

Feel free to fork this project and submit pull requests with improvements!

## 📄 License

This project is open source and available under the MIT License.

## 🌿 Tips for Best Experience

1. **Start with Low Priority**: Practice with low-priority tasks first
2. **Assign Team Members**: Make collaboration visible with avatars
3. **Use Filters**: Organize your forest by priority or status
4. **Watch Trees Grow**: See your tasks progress in real-time
5. **Switch Modes**: Try both grid and list views to find your preference

---

**Happy task growing! May your forest flourish! 🌲✨**
