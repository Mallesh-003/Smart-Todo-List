import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function DisplayAllTodos() {
    const [todos, setTodos] = useState([])
    useEffect(() => {
        async function getAllTodos() {
            try {
                let login_user = localStorage.getItem("login_user")
                let res = await fetch(`http://localhost:3001/todos?user_id=${login_user}`)
                let jsonRes = await res.json()
                setTodos(jsonRes)
            } catch (error) {
                console.log(error)
            }
        }
        getAllTodos()
    }, [todos])

    const onDeleteBtn = async (id) => {
        try {
            let res = await fetch(`http://localhost:3001/todos/${id}`, {
                method: "DELETE"
            })
            if (res.ok) {
                console.log("todo deleted")
            } else {
                console.log("todo not found")
            }
        } catch (error) {
            console.log(error)
        }
    }
    const onUpdateBtn = async(id)=>{
        try {
            let getTodo =  await fetch(`http://localhost:3001/todos/${id}`)
            let jsonTodo = await getTodo.json()

            let res = await fetch(`http://localhost:3001/todos/${id}`,{
                method:"PUT",
                headers:{
                    'Content-Type' : 'application/json'
                },
                body:JSON.stringify({...jsonTodo,isCompleted:!jsonTodo.isCompleted})
            })
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className="todos-container">
  {
    todos.length === 0 ? (
      <h3 className="no-todos">No Todos Found</h3>
    ) : (
      <ul className="todos-list">
        {
          todos.map(item => (
            <li className="todo-card" key={item.id}>
              <Link to={`/todo/${item.id}`} className="todo-link">
                <h4 className={item.isCompleted ? "todo-text completed" : "todo-text"}>
                  {item.todo}
                </h4>
              </Link>
              <div className="todo-actions">
                <button 
                  className="update-btn" 
                  onClick={() => onUpdateBtn(item.id)}
                >
                  {item.isCompleted ? "Completed" : "Mark As Complete"}
                </button>
                <button 
                  className="delete-btn" 
                  onClick={() => onDeleteBtn(item.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))
        }
      </ul>
    )
  }
</div>

    )
}

export default DisplayAllTodos