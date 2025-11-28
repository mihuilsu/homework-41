import { use } from 'react';

// Component that uses the use() hook to fetch data from Promise
function MessageComponent({ messagePromise }) {
  // Using the use() hook to unwrap the Promise
  const message = use(messagePromise);
  
  return (
    <div className="message-card">
      <div className="message-header">
        <h3>{message.text}</h3>
      </div>
      <div className="message-body">
        <p className="message-content">{message.data}</p>
        <p className="message-time">Load time: {message.timestamp}</p>
      </div>
    </div>
  );
}

export default MessageComponent;