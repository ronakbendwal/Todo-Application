import { createContext,useContext } from "react"
export const TodoContext=createContext({
  todo:[
    {
      id:1,
      todo:"todo msg",
      complete:false
    }
  ],
  deleteTodo:(id)=>{},
  updateTodo:(id,todo)=>{},
  addTodo:(todo)=>{},
  toggleComplete:(id)=>{}
})

export const useTodoContext=()=>
{
  return useContext(TodoContext)
}

export const TodoContextProvider=TodoContext.Provider
