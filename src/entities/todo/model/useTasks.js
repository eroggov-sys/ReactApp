import { useState, useEffect, useRef, useCallback, useMemo, useReducer } from "react"
import tasksAPI from "@/shared/api/tasks"

const tasksReducer = (state, action) =>{
  switch (action.type) {
    case 'SET_ALL': {
      return Array.isArray(action.tasks) ? action.tasks : state
    }
    case 'ADD': {
      return[...state, action.task]
    }
    case 'TOGGLE_COMPLETE': {
      const {id, isDone} = action
      return state.map((task) => {
        return task.id === id ? {...task, isDone} : task
      }) 
    }
    case 'DELETE': {
      return state.filter((task) => task.id !== action.id )
    }
    case 'DELETE_ALL': {
      return []
    }
    default: {
      return state
    }
  }
}

const useTasks = () => {
    

  const [tasks, dipatch] = useReducer(tasksReducer, [])

  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [disappearingTaskId, setDisappearingTaskId] = useState(null)
  const [appearingTaskId, setAppearingTaskId] = useState(null)

  const newTaskInputRef = useRef(null)
  
  
  const DeleteAllTasks = useCallback(() =>{

    const isConfirm = confirm("Sure?")

    if (isConfirm){ 
    
      tasksAPI.deleteAll(tasks)
      .then(() => dipatch({type: 'DELETE_ALL' }))
    }
  },[tasks])

  const DeleteTasks = useCallback((taskId) => {

    tasksAPI.delete(taskId)
    .then(() => {
      setDisappearingTaskId(taskId)
      setTimeout( () =>{
        dipatch({type: 'DELETE', id: taskId})
        setDisappearingTaskId(null)
      }, 400)
    })

  }, [])

  const ToggleTaskColplete = useCallback((taskId, isDone) =>{
    

    tasksAPI.toggleComplete(taskId, isDone)
      .then(() => {
        dipatch({type: 'TOGGLE_COMPLETE', id: taskId, isDone})
      })

  }, [])

  const AddTask = useCallback((title) => {
      const newTask ={
        title,
        isDone: false,

      }

      tasksAPI.add(newTask)
      .then((addedTask) => {
        
        dipatch({type: 'ADD', task: addedTask })
        setNewTaskTitle('')
        setSearchQuery('')
        newTaskInputRef.current.focus()
        setAppearingTaskId(addedTask.id)
        setTimeout(()=>{
          setAppearingTaskId(null)
        }, 400)
        })

      
  }, [])

  useEffect (() => {
    newTaskInputRef.current.focus()
    tasksAPI.getAll()
    .then((serverTasks) => dipatch({type: "SET_ALL", tasks: serverTasks}))
  }, [])


  const filteredTasks = useMemo(() => {
      const clearSearchQuery = searchQuery.trim().toLowerCase()

      return clearSearchQuery.length > 0 
      ? tasks.filter(({title}) => title.toLowerCase().includes(clearSearchQuery))
      : null
    }, [searchQuery, tasks])

    return {
        tasks,
        filteredTasks,

        DeleteTasks,
        DeleteAllTasks,
        ToggleTaskColplete,
        newTaskTitle,
        setNewTaskTitle,
        searchQuery,
        setSearchQuery,
        newTaskInputRef,
        AddTask,
        disappearingTaskId,
        appearingTaskId,
    }
}

export default useTasks 