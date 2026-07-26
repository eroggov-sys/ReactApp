import { useContext } from "react"
import AddTaskForm from "@/features/add-task"
import SearchTaskForm from "@/features/search-task"
import ToDoInfo from "@/features/stats"
import { TodoList, TasksContext } from "@/entities/todo"
import Button from "@/shared/ui/Button"
import styles from './Todo.module.scss'

const Todo = () => {
  const {firstIncompliteTaskRef} = useContext(TasksContext)
  

  return(
    <div className={styles.todo}>
      <h1 className={styles.title}>To Do List</h1>
      <AddTaskForm styles={styles} />
      <SearchTaskForm styles={styles} />
      <ToDoInfo styles={styles} />
      <Button 
      onClick={() => firstIncompliteTaskRef.current?.scrollIntoView({behavior: 'smooth'})}
      >
        Show first incomplite task</Button>
      <TodoList styles={styles} />
    
    </div>
    )
}

export default Todo