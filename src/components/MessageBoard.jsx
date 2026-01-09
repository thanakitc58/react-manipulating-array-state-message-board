import { useState } from 'react';

function MessageBoard() {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputMessage.trim()) {
      setMessages([...messages, inputMessage]);
      setInputMessage('');
    }
  };


  const handleDelete = (index) => {
    const newMessages = messages.filter((_, messageIndex) => messageIndex !== index);
    setMessages(newMessages);
  };
    
  return (
    <div className="app-wrapper">
      <h1 class="app-title">Message board</h1>
      <div class="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
          />
        </label>
        <button className="submit-message-button" onClick={handleSubmit}>Submit</button>
      </div>
      <div class="board">
        {messages.map((message, index) => (   
          <div className="message" key={index}>
            <h1>{message}</h1>
          <button className="delete-button" onClick={() => handleDelete(index)}>x</button>
        </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
