import { useState } from "react";

function MessageBoard() {
  const [inputText, setInputText] = useState("");
  const [todoList, setTodoList] = useState([]);

  const handleAddTodoList = (event) => {
    event.preventDefault();
    const newTodoList = [...todoList, inputText];
    setTodoList(newTodoList);
    setInputText("");
  };

  const handleDeleteTodoList = (index) => {
    const newTodoList = todoList.filter(
      (item, itemIndex) => itemIndex !== index
    );
    setTodoList(newTodoList);
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <div className="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
        </label>
        <button className="submit-message-button" onClick={handleAddTodoList}>
          Submit
        </button>
      </div>
      <div className="board">
        {todoList.map((todo, index) => (
          <div className="message" key={index}>
            <h1>{todo}</h1>
            <button
              className="delete-button"
              onClick={() => handleDeleteTodoList(index)}
            >
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
