import './App.css';
import {useState} from "react";



//Sub component

//Create the input and addition functions

function TodoInput({addTodo}){
    const [todoText,setTodoText] = useState("");

    const handleInputChange = (e) =>{
        setTodoText(e.target.value);
    };

    const handleAddTodo = () =>{
       if(todoText.trim() !== ""){
           addTodo(todoText);
           setTodoText("");
       }
    };

    return(
        <div className="todo-input">
            <input
                type="text"
                placeholder="Enter todo..."
                value={todoText}
                onChange={handleInputChange}
            />
            <button className="add-btn" onClick={handleAddTodo}>add</button>
        </div>
    );
}


function TodoItem({todo,index,toggleDone,deleteTodo}){
    return(
        <li key={index}
            className={todo.done ? 'todo-done':''}
            onClick={() => toggleDone(index)}>
            {todo.text}
            <button className="delete-btn"
                    onClick={(e) => {
                        e.stopPropagation();
                        deleteTodo(index);}}>
                x
            </button>
        </li>
    );
}


function TodoList({todos,toggleDone,deleteTodo}){
    return(
        <ul className="todo-list">
            {todos.map((todo,index) => (
                <TodoItem key={index}
                          todo={todo}
                          index={index}
                          toggleDone={toggleDone}
                          deleteTodo={deleteTodo}
                />
            ))}
        </ul>
    );
}

//main component
function App() {
    const[todos,setTodos] = useState([]);

    const addTodo  = (text) =>{
        setTodos([...todos,{text,done:false}]);
    };

    const toggleDone = (index) =>{
        const newTodos = [...todos];
        newTodos[index].done = !newTodos[index].done;
        setTodos(newTodos);
    };

    const deleteTodo = (index) =>{
        const newTodos = todos.filter((_,i) => i !== index);
        setTodos(newTodos);
    };

    return (
      <div className="App">
        <h2>Todo List</h2>
        {/* only show the text if there is no todolist */}
        {todos.length === 0 && <p>Add the things you need to do today...</p>}
        <TodoInput addTodo={addTodo}/>
        {todos.length > 0 && (<TodoList todos={todos} toggleDone={toggleDone} deleteTodo={deleteTodo}/>)}
      </div>
  );
}

export default App;
