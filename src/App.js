import './App.css';

function App() {
  return (
    <div className="App">
        <h2>Todo List</h2>
        <p>
          Add the things you need to do today...
        </p>

        <div className="todo-input">
          <input type="text" placeholder="Enter todo..."/>
          <button className="add-btn">add</button>
        </div>
        <ul className="todo-list">
            {/* add todolist here */}
        </ul>
    </div>
  );
}

export default App;
