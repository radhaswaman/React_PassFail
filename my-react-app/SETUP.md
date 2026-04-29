# Quick Start Guide - Experiment 2 Setup

This guide will help you set up and run the React project in VS Code, even if you're new to React and Vite.

## Prerequisites

Before you start, make sure you have these installed on your computer:
- **Node.js** (version 14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **VS Code** - [Download here](https://code.visualstudio.com/)

To check if you have Node.js and npm installed, open a terminal and run:
```bash
node --version
npm --version
```

You should see version numbers for both.

---

## Step-by-Step Setup Instructions

### Step 1: Open the Project in VS Code

1. Open VS Code
2. Go to **File → Open Folder**
3. Navigate to: `C:\Users\radha\OneDrive\Documents\TY\sem6\Web_Technology\WT_Assignment7\experiment2\my-react-app`
4. Click **Select Folder**

The project folder structure will now appear in the left sidebar.

---

### Step 2: Open a Terminal in VS Code

1. In VS Code, go to **Terminal → New Terminal** (or press `Ctrl + Backtick`)
2. A terminal window should open at the bottom of the screen
3. Make sure you're in the project directory. The terminal path should show:
   ```
   ...\experiment2\my-react-app>
   ```

---

### Step 3: Install Dependencies

In the terminal, type the following command and press Enter:

```bash
npm install
```

**What this does:**
- Downloads and installs all the packages needed to run the project
- Creates a `node_modules` folder with all dependencies
- This may take a minute or two

**Expected output:**
```
up to date, audited 158 packages
```

If dependencies are already installed, it will say "up to date".

---

### Step 4: Start the Development Server

In the terminal, type the following command and press Enter:

```bash
npm run dev
```

**What this does:**
- Starts the development server
- Watches for changes in your code and automatically refreshes the browser

**Expected output:**
```
VITE v7.3.1  ready in 1161 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

---

### Step 5: View the App in Your Browser

1. Open your web browser (Chrome, Firefox, Edge, etc.)
2. Go to: `http://localhost:5173/`
3. You should see the React app with:
   - A heading: "React Components, Props, and State Demo"
   - Three personalized greetings (Hello Radha, Hello Ankit, Hello Priya)
   - A counter with Increment and Decrement buttons

---

## Testing the App

Try these interactions to see the app in action:

1. **Test the Counter (State):**
   - Click the **Increment** button → the count increases
   - Click the **Decrement** button → the count decreases
   - This demonstrates how React state works

2. **View Component Reusability:**
   - The three greeting messages show how the same component (`Greeting.jsx`) can be reused with different data (props)

---

## Project Structure Explained

```
src/
├── App.jsx           - Main component that displays greeting and counter
├── Greeting.jsx      - Reusable component that displays personalized greetings
├── Counter.jsx       - Component that manages count state
├── main.jsx          - Entry point of the application
└── index.css         - Global styles
```

**Key Concepts:**
- **Props**: Data passed from parent to child (like the `name` prop in Greeting)
- **State**: Data that can change within a component (like `count` in Counter)
- **Components**: Reusable pieces of UI (Greeting and Counter are components)

---

## Stopping the App

To stop the development server:
1. Go back to VS Code terminal
2. Press `Ctrl + C`
3. Type `Y` and press Enter to confirm

---

## Common Issues & Solutions

### Issue: "npm: command not found"
**Solution:** Node.js is not installed. Download and install it from [nodejs.org](https://nodejs.org/)

### Issue: Port 5173 already in use
**Solution:** Another process is using the port. Try:
```bash
npm run dev -- --port 3000
```
Then visit `http://localhost:3000/`

### Issue: Changes not showing in browser
**Solution:** 
- Make sure the dev server is running (you should see the "VITE ready" message)
- Try refreshing the browser (Ctrl + R)
- Check the browser console for errors (F12)

### Issue: Module not found errors
**Solution:** Run `npm install` again to ensure all dependencies are installed

---

## Next Steps

Once the app is running, you can:
1. **Edit components:** Try changing the text in `Greeting.jsx` or `Counter.jsx`
2. **Add new users:** Modify the `users` array in `App.jsx` to add more greeting messages
3. **Styling:** Modify `App.css` to change the appearance
4. **Learn React:** Check out [React Documentation](https://react.dev/)

---

## Building for Production

When you're ready to deploy, run:

```bash
npm run build
```

This creates an optimized production version in the `dist/` folder.

---

**Congratulations! Your React app is now running! 🎉**
