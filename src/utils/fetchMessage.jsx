// Function that returns a Promise with delay
// Simulates an asynchronous request to the server
export function fetchMessage(delay = 2000) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // 90% success rate for demonstration purposes
      const success = Math.random() > 0.1;
      
      if (success) {
        resolve({
          text: "Data loaded successfully!",
          timestamp: new Date().toLocaleTimeString('en-US'),
          data: "This message was fetched using the use() hook"
        });
      } else {
        reject(new Error("Error loading data"));
      }
    }, delay);
  });
}