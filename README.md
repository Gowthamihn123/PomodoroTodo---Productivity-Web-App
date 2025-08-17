# PomodoroTodo - Productivity Web App

A beautiful, feature-rich productivity application that seamlessly combines a to-do list with the Pomodoro time-management technique. Built with React, TypeScript, and Tailwind CSS.

![PomodoroTodo Screenshot](https://via.placeholder.com/800x400/EF4444/FFFFFF?text=PomodoroTodo+App)

## 🍅 Features

### Core Functionality
- **Smart To-Do List**: Add, edit, delete, and reorder tasks with drag-and-drop
- **Pomodoro Timer**: Beautiful tomato-styled timer with realistic visual effects
- **Break Management**: Automatic break timers with coffee cup styling
- **Progress Tracking**: Daily statistics and achievement system
- **Local Persistence**: All data saved automatically to browser storage

### Advanced Features
- **Keyboard Shortcuts**: 
  - `Space` - Play/pause timer
  - `Ctrl+N` - Focus add task input
  - `Ctrl+S` - Open settings
  - `Esc` - Close timer/modals
- **Customizable Themes**: Tomato Red, Mint Green, Midnight Dark
- **Audio Notifications**: Gentle sound alerts when sessions complete
- **Responsive Design**: Perfect on mobile, tablet, and desktop
- **Smooth Animations**: Polished micro-interactions throughout

### Timer Features
- **Adjustable Durations**: Customize work and break periods
- **Visual Progress**: Circular progress indicator around tomato/coffee cup
- **Session Tracking**: Track completed pomodoros per task
- **Auto-Break**: Optional automatic break timer start

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pomodoro-todo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment to any static hosting service.

## 🎯 How to Use

### Getting Started
1. **Add Your First Task**: Use the input field at the top to add a task
2. **Start a Pomodoro**: Click the tomato icon (🍅) next to any task
3. **Focus**: Work for the set duration (default 25 minutes)
4. **Take a Break**: Enjoy your break when the timer completes
5. **Track Progress**: Complete tasks and watch your statistics grow

### Pro Tips
- **Drag & Drop**: Reorder tasks by dragging them
- **Edit Tasks**: Click on any task text to edit it inline
- **Keyboard Navigation**: Use shortcuts for faster workflow
- **Customize Settings**: Adjust timer durations and themes in settings
- **View Stats**: Check your progress and achievements in the stats modal

## 🛠️ Technical Details

### Built With
- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **React Beautiful DnD** - Drag and drop functionality
- **Date-fns** - Date manipulation utilities
- **Vite** - Fast build tool and development server

### Architecture
```
src/
├── components/           # React components
│   ├── Dashboard/       # Statistics and progress components  
│   ├── Layout/          # Header and layout components
│   ├── PomodoroTimer/   # Timer modal and tomato visual
│   ├── Settings/        # Settings modal
│   └── TodoList/        # Task list and task item components
├── contexts/            # React Context providers
├── hooks/               # Custom React hooks
├── types/               # TypeScript type definitions
└── utils/               # Helper functions and utilities
```

### Key Features Implementation
- **State Management**: React Context API with useReducer
- **Persistence**: localStorage with automatic serialization
- **Timer Logic**: Custom hook with setInterval management
- **Keyboard Shortcuts**: Global event listeners with proper cleanup
- **Audio**: Web Audio API for notification sounds
- **Themes**: Dynamic CSS classes with Tailwind variants

## 🎨 Design Philosophy

PomodoroTodo follows modern design principles:

- **Warm Color Palette**: Reds and oranges for focus, greens for breaks
- **Micro-interactions**: Smooth hover states and transitions
- **Visual Hierarchy**: Clear information architecture
- **Accessibility**: Keyboard navigation and focus management
- **Mobile-First**: Responsive design that works everywhere

## 🔧 Customization

### Themes
Three built-in themes are available:
- **Tomato Red** (Default): Warm, energizing red palette
- **Mint Green**: Cool, calming green palette  
- **Midnight Dark**: Professional dark theme

### Timer Settings
- Work duration: 1-60 minutes
- Break duration: 1-30 minutes
- Long break: 1-60 minutes
- Auto-start breaks: Optional
- Sound notifications: Toggle on/off

## 📱 Mobile Experience

The app is fully responsive and optimized for mobile use:
- Touch-friendly interface
- Swipe gestures for task management
- Optimized timer display for small screens
- Mobile keyboard support

## 🏗️ Development

### Project Structure
The codebase follows modern React best practices:
- Functional components with hooks
- TypeScript for type safety
- Custom hooks for reusable logic
- Context API for state management
- Modular component architecture

### Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🎉 Acknowledgments

- Pomodoro Technique® developed by Francesco Cirillo
- Icons provided by Lucide React
- Design inspiration from modern productivity apps
- Built with love for the productivity community

---

**Ready to boost your productivity?** Start your first pomodoro session and experience the perfect blend of task management and focused work! 🍅✨