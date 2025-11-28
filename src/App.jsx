import { Suspense, useState } from 'react';
import MessageComponent from './components/MessageComponent';
import ErrorBoundary from './components/ErrorBoundary';
import { fetchMessage } from './utils/fetchMessage';
import './index.css';

function App() {
  // State to hold the Promise
  const [messagePromise, setMessagePromise] = useState(() => fetchMessage());
  // Key to force remount of ErrorBoundary
  const [key, setKey] = useState(0);

  // Handler to reload data
  const handleReload = () => {
    setMessagePromise(fetchMessage());
    setKey(prev => prev + 1);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>React use() Hook Demo</h1>
        <p>Demonstration of the new use() hook in React</p>
      </header>

      <main className="app-main">
        {/* ErrorBoundary catches any errors from child components */}
        <ErrorBoundary key={key}>
          {/* Suspense shows fallback while Promise is pending */}
          <Suspense fallback={<div className="loading">Loading data...</div>}>
            {/* MessageComponent uses the use() hook to unwrap the Promise */}
            <MessageComponent messagePromise={messagePromise} />
            <button onClick={handleReload} className="reload-button">
              Load New Data
            </button>
          </Suspense>
        </ErrorBoundary>

        <div className="info-box">
          <h3>About this project:</h3>
          <p>
            This app demonstrates the use of the experimental use() hook 
            for working with Promises. The component automatically waits 
            for the async operation to complete and displays the result.
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;