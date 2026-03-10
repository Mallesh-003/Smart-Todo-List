import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { Navigate } from "react-router-dom";

function pendingTasks() {
    if (localStorage.getItem("login_user") == null) {
        return <Navigate to="/login" />
    }
    const [pendingTasks, setPendingTasks] = useState([])
    useEffect(() => {
        async function getAllPendingTodos() {
            try {
                let user_id = localStorage.getItem('login_user')
                let res = await fetch(`http://localhost:3001/todos?user_id=${user_id}&isCompleted=false`)
                let jsonRes = await res.json()
                setPendingTasks(jsonRes)

            } catch (error) {
                console.log(error)
            }
        }
        getAllPendingTodos()
    })

    return (
        <div className="pending-container">
            <Navbar />
            <h1 className="pending-title">Pending Todos</h1>
            {
                pendingTasks.length === 0 ? (
                    <h3 className="no-pending">No Pending Tasks</h3>
                ) : (
                    <ul className="pending-list">
                        {
                            pendingTasks.map(item => (
                                <li className="pending-card" key={item.id}>
                                    <h2 className="pending-text">{item.todo}</h2>
                                </li>
                            ))
                        }
                    </ul>
                )
            }
        </div>

    )
}

export default pendingTasks