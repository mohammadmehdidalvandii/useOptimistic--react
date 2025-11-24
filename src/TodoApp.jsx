import { useState ,useOptimistic } from 'react'

function TodoApp() {
    const [todos , setTodos] = useState([
        {id:1 , text:'Learn React.js'},
        {id:1 , text:'Learn Next.js'},
    ]);

    const [optimisticTodos , addOptimisticTodo] = useOptimistic(
        todos,
        (state , newTodo)=>[...state , newTodo]
    );

    const handleAdd = async ()=>{
        const newTodo = {id:Date.now(), text:'New Task'};

        // First update UI
        addOptimisticTodo(newTodo);

        // Example update Server
        await new  Promise((res)=>setTimeout(res,1000));

        // Finished 
        setTodos((prev)=>[...prev,newTodo])
    }

  return (
    <div>
        <h1>TodoList</h1>
        {optimisticTodos.map((todo)=>(
            <li key={todo.id}>{todo.text}</li>
        ))}
        <button onClick={handleAdd}>Add</button>
    </div>
  )
}

export default TodoApp