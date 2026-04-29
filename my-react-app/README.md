# Experiment 2: React Components, Props, and State Demo

## Project Overview

This is a React application that demonstrates fundamental React concepts:
- **Components**: Building reusable UI elements
- **Props**: Passing data from parent to child components
- **State**: Managing dynamic data within components
- **Hooks**: Using `useState` for state management

## Features

✅ **Greeting Component with Props** - Shows how to pass data to child components  
✅ **Counter Component with State** - Demonstrates state management and event handling  
✅ **Component Reusability** - Shows how one component can be rendered multiple times with different data

## Quick Start

**⚡ First time? Read the [SETUP.md](./SETUP.md) file for complete step-by-step instructions!**

For quick reference:
```bash
npm install    # Install dependencies
npm run dev    # Start development server
```

Then open `http://localhost:5173/` in your browser.

## Project Structure

```
src/
├── App.jsx           # Main component - combines Greeting and Counter
├── Greeting.jsx      # Demonstrates props - receives name prop from App
├── Counter.jsx       # Demonstrates state - manages count state
├── main.jsx          # Application entry point
├── App.css           # Styling
└── index.css         # Global styles
```

## Understanding the Code

### Greeting Component (Props Example)
```jsx
function Greeting({ name }) {
  return <h2>Hello, {name}! Welcome to React.</h2>;
}
```
- Receives `name` as a prop
- Displays personalized greeting
- Reused three times in App.jsx with different names

### Counter Component (State Example)
```jsx
const [count, setCount] = useState(0);
```
- Uses `useState` hook to manage count state
- Increment/Decrement buttons update state
- Component re-renders when state changes

## Available Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run lint` | Check code quality |
| `npm run preview` | Preview production build locally |

## Learning Resources

- [React Official Documentation](https://react.dev)
- [React Hooks Documentation](https://react.dev/reference/react/hooks)
- [Vite Documentation](https://vite.dev)

## Troubleshooting

**App not running?** See the [SETUP.md](./SETUP.md) file's "Common Issues & Solutions" section.

## Technologies Used

- **React 19** - UI library
- **Vite 7** - Build tool and development server
- **Node.js** - JavaScript runtime
- **npm** - Package manager
