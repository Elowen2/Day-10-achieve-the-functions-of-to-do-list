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


function TodoItem({todo}){
    return(
        <li className="todo-item">
            {todo.text}
            <button className="delete-btn">x</button>
        </li>
    );
}


function TodoList({todos}){
    return(
        <ul className="todo-list">
            {todos.map((todo,index) => (
                <TodoItem key={index} todo={todo}/>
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

  return (
    <div className="App">
        <h2>Todo List</h2>
        <p>
          Add the things you need to do today...
        </p>

        <TodoInput addTodo={addTodo}/>
        <ul className="todo-list"></ul>
        {todos.length > 0 && <TodoList todos={todos} />}
    </div>
  );
}

export default App;
