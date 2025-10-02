import React from 'react';
import { Draggable } from 'react-beautiful-dnd';

const TaskCard = ({ task, index, onTaskClick }) => {
  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high': return '🔥';
      case 'medium': return '⚡';
      case 'low': return '😊';
      default: return '';
    }
  };

  return (
    <Draggable draggableId={task.id.toString()} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={() => onTaskClick && onTaskClick(task)}
          className={`bg-gradient-to-br from-white to-gray-50 p-4 rounded-xl shadow-md mb-3 cursor-pointer transition-all duration-300 border border-gray-200 hover:border-blue-300 hover:scale-105 ${
            snapshot.isDragging ? 'shadow-2xl ring-4 ring-blue-200 scale-105' : ''
          }`}
          style={provided.draggableProps.style}
        >
          <div className="flex justify-between items-start mb-2">
            <h4 className="font-semibold text-gray-800 text-sm flex-1 pr-2">{task.title}</h4>
            {getPriorityIcon(task.priority)}
          </div>
          {task.description && (
            <p className="text-xs text-gray-600 mb-3 line-clamp-2 leading-relaxed">  {/* Tailwind line-clamp plugin nahi, CSS use */}
              {task.description}
            </p>
          )}
          {task.priority && (
            <span className={`inline-block px-2 py-1 text-xs rounded-full font-medium mb-2 ${
              task.priority === 'high' ? 'bg-red-100 text-red-800' :
              task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
              'bg-green-100 text-green-800'
            }`}>
              {task.priority.toUpperCase()}
            </span>
          )}
          <div className="text-xs text-gray-500 flex items-center justify-between">
            <span className="capitalize">{task.status.replace('_', ' ')}</span>
            <span className="text-blue-600 font-medium">✏️ Edit</span>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;