import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import { useParams, useSearchParams } from 'react-router-dom'

function SingleTodo() {
    const [data, setData] = useState({})
    const { id } = useParams()
    useEffect(() => {
        async function getSingleTodo() {
            try {
                let res = await fetch(`http://localhost:3001/todos/${id}`)
                let jsonRes = await res.json();
                setData(jsonRes)
            } catch (error) {
                console.log(error)
            }
        }
        getSingleTodo()
    }, [])
    return (
        <div className="single-container">
            <Navbar />
            <div className="single-card">
                <h2 className="single-title">{data.todo}</h2>
                <h3 className={data.isCompleted ? "status completed" : "status pending"}>
                    Status: {data.isCompleted ? "Completed" : "Pending"}
                </h3>
                <p className="single-date">{data.date}</p>
            </div>
        </div>

    )
}

export default SingleTodo