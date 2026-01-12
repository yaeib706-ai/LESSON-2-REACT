import React from 'react'

export default function ToDoItem({ code, title, status,onDone,onDelete }) {

  return (
    <li style={{ color: status ? 'green' : 'red' }}>
       {title}{status ? ' (done)' : ' (not done)'}
       {<button onClick={() => onDelete(code)}>מחיקה</button>}
      {!status && (
        <button onClick={() => onDone(code)}>
          המשימה בוצעה
        </button>
      )}    </li>
  );
}
