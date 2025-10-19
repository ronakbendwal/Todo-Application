import { useEffect, useState } from 'react'
import { TodoContext, TodoContextProvider } from './context/index.js'
// import './App.css'
import {Todoform,Todoitems} from './components/index.js'

function App() {
  const [todo,setTodo]= useState([])

  const addTodo=(todo)=>{
    setTodo((prev)=>[...prev,{id:Date.now(),...todo}])
  }

  const updateTodo=(id,todo)=>{
    setTodo((prev)=>prev.map((prevtodo)=> (prevtodo.id=== id ? todo:prevtodo)))
  }

  const deleteTodo=(id)=>{
    setTodo((prev)=>prev.filter((todo)=>todo.id!==id))
  }

  const toggleComplete=(id)=>{
    setTodo((prev)=>prev.map((prevtodo)=>(prevtodo.id===id ? {...prevtodo,complete:!prevtodo.complete} : prevtodo)))
  }

  useEffect(()=>{
    const todos=JSON.parse(localStorage.getItem("todosforstorage"))
    if(todos && todos.length>0)
    {
      setTodo(todos)
    }
  },[])

  useEffect(()=>{
    localStorage.setItem("todosforstorage",JSON.stringify(todo))
  },[todo])
  return (  
    <TodoContextProvider value={{todo,deleteTodo,addTodo,updateTodo,toggleComplete}}>
      <div className="bg-[#172842]  min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    <div className="mb-4">
                        <Todoform/>
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                      {todo.map((singletodo)=>(
                        <div key={singletodo.id}
                        className='w-full'>
                          <Todoitems todo={singletodo} />
                        </div>
                      ))}
                    </div>
                </div>
            </div>
    </TodoContextProvider>
  )
}

export default App
