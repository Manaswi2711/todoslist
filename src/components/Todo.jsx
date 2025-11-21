import React from 'react'

function Todo({t,deleteTodo,i}) {
  return (
    <div>
       <li>
        {t}
         <button
         onClick={()=>{
            deleteTodo(i);
         }}
         >
            Delete
         </button>
       </li>
    </div>
  )
}

export default Todo;
