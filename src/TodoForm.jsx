import React, { useState } from 'react';

export default function TodoForm({ onAddTask }) {
  const [newTask, setNewTask] = useState('');

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (newTask === '') return;

    onAddTask(newTask);
    setNewTask('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={newTask}
        onChange={e => setNewTask(e.target.value)}
      />
      <button>להוסיף</button>
    </form>
  );
}
