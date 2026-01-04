# Task Manager - Next.js Project

A simple, real-world task management application built with Next.js and TypeScript.

## Features

- ✅ Add new tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Delete tasks
- ✅ Filter tasks (All, Active, Completed)
- ✅ Local storage persistence
- ✅ Responsive design
- ✅ TypeScript support

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
task-manager/
├── components/          # React components
│   ├── TaskForm.tsx    # Add new tasks
│   ├── TaskList.tsx    # Display task list
│   ├── TaskItem.tsx    # Individual task
│   └── TaskFilter.tsx  # Filter controls
├── pages/              # Next.js pages
│   ├── index.tsx       # Main page
│   └── _app.tsx        # App wrapper
├── styles/             # CSS styles
│   └── globals.css     # Global styles
└── package.json        # Dependencies
```

## Technologies Used

- Next.js 14
- React 18
- TypeScript
- CSS3