// import React from 'react';
import { useState } from 'react';
function MessageBoard() {
  // ประกาศตัวแปร state สำหรับเก็บข้อความที่กำลังพิมพ์
  const [message, setMessage] = useState('');
  // ประกาศตัวแปร state สำหรับเก็บข้อความทั้งหมดในรูปแบบ array
  const [messages, setMessages] = useState([]);

  // Event handler สำหรับเมื่อกดปุ่ม Submit เพื่อเพิ่มข้อความใหม่เข้าไปใน array
  const handleSubmit = (e) => {
    // ป้องกันการ submit อัตโนมัติของ form เพื่อไม่ให้หน้าเว็บ reload
    e.preventDefault();
    setMessages([...messages, message]);
    setMessage('');
  };
  // Event handler สำหรับเมื่อมีการเปลี่ยนแปลงค่าใน input field
  const handleMessage = (e) => {
    setMessage(e.target.value);
  };

  // Event handler สำหรับลบข้อความออกจาก array โดยใช้ index
  const handleDelete = (index) => {
    setMessages(messages.filter((_, i) => i !== index));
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
            // ใช้ state message เป็น value ของ input field
            value={message}
            // เรียกใช้ event handler handleMessage เมื่อมีการเปลี่ยนแปลงค่าใน input
            onChange={handleMessage}
          />
        </label>
        {/* เรียกใช้ event handler handleSubmit เมื่อกดปุ่ม Submit */}
        <button type="button" className="submit-message-button" onClick={handleSubmit}>Submit</button>
      </div>
      <div class="board">
        {/* ใช้ .map() เพื่อแสดงข้อความทั้งหมดจาก state messages array */}
        {messages.map((message, index) => (
          <div key={index} className="message">
            <h1>{message}</h1>
            {/* เรียกใช้ event handler handleDelete เมื่อกดปุ่มลบ โดยส่ง index เป็น parameter */}
            <button className="delete-button" onClick={() => handleDelete(index)}>x</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
