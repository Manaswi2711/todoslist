import React, { useEffect, useState } from 'react'
import Todo from './todo';
function Todos() {
const[todos,setTodos]=useState([
    "hello",
    "hai",
]
);  
useEffect(()=>{
  console.log("Mounted");
},[todos]);
function addNewTodo(){
    var ntodo=document.getElementById("d1").value;
    setTodos((ctodos)=>{
        // ctodos.push(ntodo);
        return[...ctodos,ntodo];
    });
}
function deleteTodo(ind){
setTodos((ctodos)=>ctodos.filter((t,i)=>i != ind));
}
  return (
    <div>
      <h1> Todolist</h1>
      <input type= "text" id="d1"/>
      <button onClick={()=>{
        addNewTodo();
      }}>
        Add Todo
      </button>
      <ul>
         {
           todos.map((t,i)=>{
            return <div>
                     <Todo t={t} deleteTodo={deleteTodo} i={i}></Todo>
                   </div>
           }) 
         }
      </ul>
    </div>
  )
}

export default Todos;
