import React, { useState } from 'react'
import ToDoItem from './ToDoItem'
import TodoForm from './TodoForm'
import Dialog from './Dialog'

export default function TodoList() {
  const [tasks, setTasks] = useState([
    { code: 1, title: 'Buy groceries', status: true },
    { code: 2, title: 'Clean the house', status: false },
    { code: 3, title: 'Read a book', status: true }
  ]);
  const [showDialog, setShowDialog] = useState(false);
  const [showDialogDelete, setShowDialogDelete] = useState(false);
const [taskToDelete, setTaskToDelete] = useState(null);

  const markAsDone = (code) => {
  const updatedTasks = tasks.map(task =>
    task.code === code
      ? { ...task, status: true }
      : task
  );
  

  setTasks(updatedTasks);
};
const onDelete = (code) => {
  setTaskToDelete(code);
  setShowDialogDelete(true);
};
const deleteTask = () => {
  setTasks(tasks.filter(task => task.code !== taskToDelete));
  setShowDialogDelete(false);
  setTaskToDelete(null);
};


  const addTask = (title) => {
    if (tasks.some(task => task.title === title)) return;
if(title==='') return;
    const newTask = {
      code: tasks.length + 1,
      title,
      status: false
    };

    setTasks([...tasks, newTask]);
  setShowDialog(true);
  };



  return (
    <div>
      <h2>רשימת מטלות</h2>
  {showDialog && (
  <Dialog
    windowColor="lightblue"
    onClose={() => setShowDialog(false)}
  >
    <h3>המשימה נוספה בהצלחה</h3>
    <p>המשימה נוספה לרשימה</p>
  </Dialog>
)}
{showDialogDelete && (
  <Dialog
    windowColor="lightcoral"
    onClose={() => setShowDialogDelete(false)}
    OnDelete={deleteTask}
  >
    <h3>האם למחוק את המשימה?</h3>
    <p>פעולה זו אינה ניתנת לביטול</p>
  </Dialog>
)}

      <TodoForm onAddTask={addTask} />

      <ul>
        {tasks.map(task => (
          <ToDoItem
            key={task.code}
            code={task.code}
            title={task.title}
            status={task.status}
            onDone={markAsDone}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </div>
  );
}
