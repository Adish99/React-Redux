import { MdDeleteForever } from "react-icons/md";
import { useState } from "react";
import "./todo.css";
import { useDispatch, useSelector } from "react-redux"
import { addAction, clearAllAction, deleteAction } from "../Task";

export const Todo=()=>{
    const [inputVal,setInputVal]=useState("");

    const tasks=useSelector((state)=>state.task);
    console.log(tasks);

    const dispatch=useDispatch();
const handleFormSubmit=(e)=>{
    e.preventDefault();
    if(inputVal.trim()==="") return;
    dispatch(addAction(inputVal));
    return setInputVal("");
}

const handleDeleteTodo=(id)=>{
    dispatch(deleteAction(id))
}
   
const handleClearAll=()=>{
    dispatch(clearAllAction())
};

    return(
       <div className="container">
<div className="todo-app">
    <h1>
        <i className="fa-regular fa-pen-to-square"></i>Todo Lists:
    </h1>
    <div className="row">
<form autoComplete="off" onSubmit={handleFormSubmit}>
<input type="text" id="input-box" placeholder="Add a new task" value={inputVal} onChange={(e)=>setInputVal(e.target.value)} autoComplete="off"  />
<button>Add Task</button>
</form>
    </div>
    <ul className="list-container">
        {
        tasks.map((currElem,index)=>{
            return(
                <li key={index}>
                    <p>{index} {currElem}</p>
                    <MdDeleteForever className="icon-style" onClick={()=>handleDeleteTodo(index)} />
                </li>
            )
        })
        }
    </ul>
     <button onClick={handleClearAll} className="clearBtn">Clear All</button>
</div>
        </div>
    )
}