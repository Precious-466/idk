import { useState } from "react";
import Signup from "./Signup";
import Login from "./Login";
import TaskList from "./TaskList";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  const handleLoginSuccess = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken("");
  };

  return (
    <div>
      <h1>Taskflow</h1>
      {token ? (
        <TaskList token={token} onLogout={handleLogout} />
      ) : (
        <>
          <Signup />
          <Login onLoginSuccess={handleLoginSuccess} />
        </>
      )}
    </div>
  );
}

export default App;
