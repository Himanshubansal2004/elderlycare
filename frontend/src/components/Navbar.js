import { Link } from "react-router-dom";

const Navbar = ({ user, setUser }) => {
  return (
    <nav>
      <Link className="link" to="/">Home</Link>
      {user && <Link className="link" to="/tasks">Tasks</Link>}
      {user && <Link className="link" to="/volunteers">Volunteers</Link>}
      {user && <Link className="link" to="/prescriptions">MedicineTracker</Link>}
      {user ? (
        <>
          <span>Welcome, {user.name}</span>
          <button onClick={() => setUser(null)}>Logout</button>
        </>
      ) : (
        <>
          <Link className="link" to="/login">Login</Link>
          <Link className="link" to="/register">Register</Link>
        </>
      )}
    </nav>
  );
};

export default Navbar;
