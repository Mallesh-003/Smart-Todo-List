import React, { useState } from "react";
import DisplayAllTodos from "./DisplayAllTodos";
import Navbar from "./Navbar";
import { Navigate } from "react-router-dom";

function AddTodo() {

    if (localStorage.getItem("login_user") == null) {
        return <Navigate to="/login" />
    }

    const [todo, setTodo] = useState("")

    const onAddbtn = async () => {
        try {
            let date = new Date()
            let res = await fetch(`http://localhost:3001/todos`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    todo: todo,
                    isCompleted: false,
                    date: date.toLocaleTimeString(),
                    user_id: localStorage.getItem("login_user")
                })
            })
            if (res.ok) {
                console.log("todo added successfully")
            }
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className="addtodo-container">
            <Navbar />
            <div className="addtodo-form">
                <label>Todo:</label>
                <input
                    type="text"
                    className="todo-input"
                    onChange={(event) => setTodo(event.target.value)}
                    required
                />
                <button className="add-btn" onClick={onAddbtn}>Add Todo</button>
            </div>
            <DisplayAllTodos />
        </div>

    )
}

export default AddTodo