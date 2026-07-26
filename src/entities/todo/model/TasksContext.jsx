import { createContext, useMemo, } from "react";
import useTasks from "./useTasks";
import useIncompleteTaskScroll from "./useIncompleteTaskScroll";

export const TasksContext = createContext({}) 

export const TasksProvider = (props) =>{
    const {children} = props

  const {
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
  } = useTasks()

  const {
    firstIncompliteTaskId,
    firstIncompliteTaskRef,
  } = useIncompleteTaskScroll(tasks)

  const value = useMemo(() => ({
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
    firstIncompliteTaskId,
    firstIncompliteTaskRef,
  }), [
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
    firstIncompliteTaskId,
    firstIncompliteTaskRef,
  ])

    return( 
    <TasksContext.Provider value={value}>
        {children}
    </TasksContext.Provider>)
}
