import { useState } from 'react'
import { Chatbot } from 'supersimpledev';
import './Chatinput.css';

export function ChatInput({chatMessages, setChatMessages}) {
        const [inputText, setInputText] = useState('');
   
        function saveInputText(event) {
          setInputText(event.target.value);
        }

        function sendMessage() {
          const newChatMessages = [
            ...chatMessages,
          {
          // inputText saves the values that are inserted in the textbox, through this command we add the convo on the screen
            message: inputText,
            sender: 'user',
            id: crypto.randomUUID()
            // js code to run unique id each time
          }
          ]
          setChatMessages(newChatMessages);


           const response = Chatbot.getResponse(inputText);
            setChatMessages([
            ...newChatMessages,
          {
         
            message: response,
            sender: 'robot',
            id: crypto.randomUUID()
            // js code to run unique id each time
          }
          ]);
           setInputText(''); 
        }
        return (
          // it wont insert extra div 
          <div className= "chat-input-container"> 
          <input 
           placeholder = "sent a message to chatbot"  size="30" 
           onChange={saveInputText}
           value={inputText}
           className= "chat-input"
          />
          <button
            onClick={sendMessage}
            className= "send-button">
            send
            </button>
          </div>
        );
      }