import React, { useState } from 'react'
import { useTodoContext } from '../context'
function Todoform() {
  const [todo,settodo]=useState([])
  const {addTodo}=useTodoContext()

  const add=(e)=>{
    e.preventDefault()
    addTodo({todo:todo,complete:false})
    settodo("") 
  }
  return (
    <form onSubmit={add} className="flex w-full" >
            <input
                type="text"
                placeholder="Write Todo..."
                className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
                value={todo}
                onChange={(e)=>{settodo(e.target.value)}}
            />
            <button type="submit" className="rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0">
                Add
            </button>
        </form>
  )
}

export default Todoform
