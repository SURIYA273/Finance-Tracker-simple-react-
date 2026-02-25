// src/components/Navbar.jsx
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContextValue';

const Navbar = () => {
  // We grab 'user' (to see who it is) and 'logout' (to provide a button)
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="p-4 bg-slate-100 flex justify-between">
      <span>MySocialApp</span>
      
      {user ? (
        <div>
          <span>Hi, {user.userName}! </span>
          <button onClick={logout} className="text-red-500">Logout</button>
        </div>
      ) : (
        <span>Guest Mode</span>
      )}
    </nav>
  );
};

export default Navbar;