import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { Navigate } from "react-router-dom";

function CompletedTasks() {

    if (localStorage.getItem("login_user") == null) {
        return <Navigate to="/login" />
    }

    const [completedTodos, SetCompletedTodos] = useState([])
    useEffect(() => {
        async function getAllCompletedTasks() {
            try {
                let user_id = localStorage.getItem("login_user")
                let res = await fetch(`http://localhost:3001/todos?user_id=${user_id}&isCompleted=true`)
                let jsonRes = await res.json()
                SetCompletedTodos(jsonRes)
            } catch (error) {
                console.log(error)
            }
        }
        getAllCompletedTasks()
    })
    return (
        <div className="completed-container">
            <Navbar />
            <h1 className="completed-title">Completed Todos</h1>
            {
                completedTodos.length === 0 ? (
                    <h3 className="no-completed">No Completed Tasks</h3>
                ) : (
                    <ul className="completed-list">
                        {
                            completedTodos.map(item => (
                                <li className="completed-card" key={item.id}>
                                    <h3 className="completed-text">{item.todo}</h3>
                                </li>
                            ))
                        }
                    </ul>
                )
            }
        </div>

    )
}
export default CompletedTasks