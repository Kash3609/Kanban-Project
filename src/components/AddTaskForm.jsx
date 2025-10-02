import React, { useState } from 'react';

const AddTaskForm = ({ onAddTask }) => {
  const [formData, setFormData] = useState({ title: '', description: '', priority: 'low' });
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title.trim()) {
      onAddTask(formData);
      setFormData({ title: '', description: '', priority: 'low' });
      setShowForm(false);  // Form close kar do after submit
    }
  };

  const handleToggleForm = () => {
    setShowForm(!showForm);
  };

  return (
    <div className="max-w-md mx-auto mb-8">
      {/* Toggle Button - Jab Form Closed Ho */}
      {!showForm ? (
        <button
          onClick={handleToggleForm}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 px-6 rounded-xl font-semibold text-lg shadow-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
        >
          <span>➕</span>
          <span>Add New Task</span>
        </button>
      ) : (
        // Form - Jab Open Ho
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-lg space-y-4 animate-slideDown">
          <h3 className="text-xl font-bold text-gray-800 text-center mb-4 flex items-center justify-center space-x-2">
            <span>📝</span>
            <span>New Task</span>
          </h3>
          
          {/* Title Input */}
          <input
            type="text"
            placeholder="Enter task title..."
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
            required
          />
          
          {/* Description Textarea */}
          <textarea
            placeholder="Enter task description (optional)..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none h-24 resize-none transition-all"
            rows="3"
          />
          
          {/* Priority Select */}
          <select
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
          >
            <option value="low">Low Priority 😊</option>
            <option value="medium">Medium Priority ⚡</option>
            <option value="high">High Priority 🔥</option>
          </select>
          
          {/* Action Buttons */}
          <div className="flex space-x-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 px-4 rounded-lg font-medium hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-md"
            >
              Add Task 🚀
            </button>
            <button
              type="button"
              onClick={handleToggleForm}
              className="flex-1 bg-gray-300 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-400 transition-all duration-300"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Custom Animation CSS */}
      <style jsx>{`
        @keyframes slideDown {
          from { transform: translateY(-10px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default AddTaskForm;