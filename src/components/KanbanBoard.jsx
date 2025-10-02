import React, { useState, useEffect } from 'react';
import { DragDropContext } from 'react-beautiful-dnd';
import Column from './Column';
import AddTaskForm from './AddTaskForm';
import TaskModal from './TaskModal';
import { v4 as uuidv4 } from 'uuid';

const KanbanBoard = () => {
  const [columns, setColumns] = useState({
    todo: { id: 'todo', title: 'To Do ⏰', tasks: [] },
    'in_progress': { id: 'in_progress', title: 'In Progress ⚡', tasks: [] },
    done: { id: 'done', title: 'Done ✅', tasks: [] },
  });
  const [selectedTask, setSelectedTask] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('kanbanData');
    if (saved) {
      setColumns(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('kanbanData', JSON.stringify(columns));
  }, [columns]);

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;

    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const startColumn = columns[source.droppableId];
    const finishColumn = columns[destination.droppableId];

    if (startColumn === finishColumn) {
      const newTasks = Array.from(startColumn.tasks);
      const [removed] = newTasks.splice(source.index, 1);
      newTasks.splice(destination.index, 0, removed);
      setColumns({ ...columns, [source.droppableId]: { ...startColumn, tasks: newTasks } });
    } else {
      const startTasks = Array.from(startColumn.tasks);
      const finishTasks = Array.from(finishColumn.tasks);
      const [removed] = startTasks.splice(source.index, 1);
      removed.status = finishColumn.id;  // Status update
      finishTasks.splice(destination.index, 0, removed);
      setColumns({
        ...columns,
        [source.droppableId]: { ...startColumn, tasks: startTasks },
        [destination.droppableId]: { ...finishColumn, tasks: finishTasks },
      });
    }
  };

  const addTask = (taskData) => {
    const newTask = { id: uuidv4(), ...taskData, status: 'todo' };
    setColumns({ ...columns, todo: { ...columns.todo, tasks: [...columns.todo.tasks, newTask] } });
  };

  const updateTask = (updatedTask) => {
    Object.keys(columns).forEach(colId => {
      const col = columns[colId];
      const taskIndex = col.tasks.findIndex(t => t.id === updatedTask.id);
      if (taskIndex !== -1) {
        const newTasks = [...col.tasks];
        newTasks[taskIndex] = updatedTask;
        setColumns({ ...columns, [colId]: { ...col, tasks: newTasks } });
        return;
      }
    });
    setShowModal(false);
    setSelectedTask(null);
  };

  const deleteTask = (taskId) => {
    Object.keys(columns).forEach(colId => {
      const col = columns[colId];
      const taskIndex = col.tasks.findIndex(t => t.id === taskId);
      if (taskIndex !== -1) {
        const newTasks = col.tasks.filter(t => t.id !== taskId);
        setColumns({ ...columns, [colId]: { ...col, tasks: newTasks } });
        return;
      }
    });
    setShowModal(false);
    setSelectedTask(null);
  };

  const handleTaskClick = (task) => {
    setSelectedTask(task);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 p-4 md:p-8">
      {/* Header - Wow Factor */}
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-2 animate-pulse">
          🚀 Kanban Task Board
        </h1>
        <p className="text-gray-600 text-lg">Manage your tasks with drag & drop magic!</p>
      </div>

      {/* Add Task Form */}
      <AddTaskForm onAddTask={addTask} />

      {/* DragDropContext */}
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {Object.values(columns).map((column) => (
            <Column key={column.id} column={column} onTaskClick={handleTaskClick} />
          ))}
        </div>
      </DragDropContext>

      {/* Modal */}
      {showModal && (
        <TaskModal
          task={selectedTask}
          onUpdate={updateTask}
          onDelete={deleteTask}
          onClose={() => {
            setShowModal(false);
            setSelectedTask(null);
          }}
        />
      )}
    </div>
  );
};

export default KanbanBoard;