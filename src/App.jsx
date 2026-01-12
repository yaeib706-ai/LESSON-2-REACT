import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TodoList from './TodoList'

function App() {
const [isLoggedIn, setIsLoggedIn] = useState(false);
const [username, setUsername] = useState('');

const login = async (e) => {
  e.preventDefault();

  // Fetch נתוני משתמשים מה־API
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/users?username=${username}`
  );

  const users = await response.json(); 
  // אם התקבלה רשימה של משתמשים שהיא לא ריקה → משתמש קיים
  if (users.length > 0) {
    setIsLoggedIn(true);
  } else {
    alert("המשתמש לא קיים בשרת");
  }
};

  return (
    <>
      {isLoggedIn ? null : (
        <form onSubmit={login}>
          <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)}/>
          <button type="submit">Login</button>
        </form>
      )}
    {isLoggedIn && <TodoList />}
    </>
  )
}

export default App
