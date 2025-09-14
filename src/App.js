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

//main component
function App() {
    const[todos,setTodos] = useState([]);

    const addTodo  = (text) =>{
        setTodos([...todos,{text,done:false}]);
        console.log("Added to to-do list",todos);
    };

  return (
    <div className="App">
        <h2>Todo List</h2>
        <p>
          Add the things you need to do today...
        </p>

        <TodoInput addTodo={addTodo}/>
        <ul className="todo-list"></ul>
        {/* add todolist here */}
    </div>
  );
}

export default App;
