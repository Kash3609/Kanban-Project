import React from 'react';
import { Droppable } from 'react-beautiful-dnd';
import TaskCard from './TaskCard';

const Column = ({ column, onTaskClick }) => {
  const getColumnColor = (id) => {
    switch (id) {
      case 'todo': return 'from-orange-500 to-yellow-500';
      case 'in_progress': return 'from-blue-500 to-indigo-500';
      case 'done': return 'from-green-500 to-emerald-500';
      default: return 'from-gray-500 to-gray-700';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 min-h-[400px] transition-all duration-300 hover:shadow-xl">
      {/* Column Header - Colorful with Icon */}
      <h3 className={`text-xl font-bold mb-4 p-2 rounded-lg text-white text-center ${
        `bg-gradient-to-r ${getColumnColor(column.id)}`
      }`}>
        {column.title}
      </h3>
      
      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            className={`min-h-[300px] p-2 rounded-lg transition-colors ${
              snapshot.isDraggingOver ? 'bg-blue-50' : 'bg-gray-50'
            }`}
            {...provided.droppableProps}
          >
            {column.tasks.length === 0 ? (
              <p className="text-gray-400 text-center py-8 italic">Drop tasks here! 📥</p>
            ) : (
              column.tasks.map((task, index) => (
                <TaskCard key={task.id} task={task} index={index} onTaskClick={onTaskClick} />
              ))
            )}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
};

export default Column;