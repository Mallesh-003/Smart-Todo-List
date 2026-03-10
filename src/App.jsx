import React from "react";
import Register from "./components/Register";
import Login from "./components/Login";
import AddTodo from "./components/AddTodo";
import DisplayAllTodos from "./components/DisplayAllTodos";
import PendingTasks from "./components/PendingTasks"
import CompletedTasks from "./components/CompletedTasks";
import { Routes,Route } from "react-router-dom";
import NoPageFound from "./components/NoPageFound";
import SingleTodo from "./components/SingleTodo";
import './App.css';


function App(){
  return(
    <Routes>
      <Route path="/" element={<AddTodo/>} />
      <Route path="/todo/:id" element={<SingleTodo/>}/>
      <Route path="login" element={<Login/>} />
      <Route path="register" element={<Register/>} />
      <Route path="pending" element={<PendingTasks/>} />
      <Route path="complete" element={<CompletedTasks/>} />
      <Route path="*" element={<NoPageFound/>} />
    </Routes>
  )
}

export default App