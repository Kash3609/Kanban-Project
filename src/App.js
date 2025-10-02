import React from 'react';
import { TaskProvider } from './context/TaskContext';
import KanbanBoard from './components/KanbanBoard';
import './index.css'; // Tailwind yahan se import hota hai

function App() {
  return (
    <TaskProvider>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Kanban Task Board
          </h1>
          <KanbanBoard />
        </div>
      </div>
    </TaskProvider>
  );
}

export default App;