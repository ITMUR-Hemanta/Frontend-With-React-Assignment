
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
            <NavLink to="/" className="navbar-brand">
                React<span>Assignment</span>
            </NavLink>

            <div className="navbar-links">
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/practical-1">Practical 1</NavLink>
                <NavLink to="/practical-2">Practical 2</NavLink>
                <NavLink to="/practical-3">Practical 3</NavLink>
            </div>
        </nav>
    );
}

export default Navbar;
