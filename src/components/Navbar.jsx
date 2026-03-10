import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

function Navbar() {
    const navigate = useNavigate()
    const styles = ({ isActive }) => {
        return {
            color: isActive ? "Violet" : "pink"
        }
    }
    const handleLogoutBtn = () => {
        localStorage.removeItem("login_user")
        navigate("/login")
    }

    return (

        <nav className="navbar">
            <div className="nav-links">
                <NavLink to="/" style={styles} className="nav-item">All Todos</NavLink>
                <NavLink to="/complete" style={styles} className="nav-item">Completed Todos</NavLink>
                <NavLink to="/pending" style={styles} className="nav-item">Pending Todos</NavLink>
            </div>
            <button className="logout-btn" onClick={handleLogoutBtn}>Logout</button>
        </nav>

    )
}

export default Navbar