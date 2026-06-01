import { useState } from 'react'



function Todo() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [updateValue, setUpdateValue] = useState();


  function handleInputChange(event) {
    setInputValue(event.target.value);
  }

  function handleUpdateChange(event) {
    setUpdateValue(event.target.updateValue);
  }

  function addTask() {
    if (inputValue.trim() !== '') {
      setTasks([...tasks, inputValue]);
      setInputValue('');
    }
  }

  function deleteTask(index) {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  }

 

  console.log("test",updateValue);

  function editTask(index, task) {
      setUpdateValue(index);
      setInputValue(task);
  }

function updateTask() {

  if(updateValue == 0 || updateValue){
      const newTasks = tasks.map((task, i) => (i === updateValue ? inputValue : task));
      setTasks(newTasks);
      setInputValue('');
      setUpdateValue(null);
    }else {
            setTasks([...tasks, inputValue]);
            setInputValue('');  
    }
}





  return(<>

        <div className="todo-container">

         <div className = "input"> 
          <h1>To-do List</h1>
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            placeholder="Enter a new task"
          />&nbsp;
          <button onClick={updateTask}>{updateValue == 0 || updateValue ? "Update" :"Add Task"}</button><br/><br/>
      
         

        </div>
        <div className = "list">
            <ol>
                {tasks.map((task, index) => (
                    <li key={index} id= "task">
                        {task}&nbsp;
                        <button className = "delete" onClick={() => deleteTask(index)}>Delete</button> &nbsp;
                        <button className = "edit" onClick={() => editTask(index, task)}>Edit</button>
                        
                    </li>
                ))}
            </ol>
        </div>
      </div> 

  </>)

}

export default Todo