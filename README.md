![HTML](https://img.shields.io/badge/HTML-5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-3-1572B6?style=flat-square&logo=css3&logoColor=white)
![React](https://img.shields.io/badge/React-Library-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-Bundler-646CFF?style=flat-square&logo=vite&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-Linter-4B32C3?style=flat-square&logo=eslint&logoColor=white)
![npm](https://img.shields.io/badge/npm-Packages-CB3837?style=flat-square&logo=npm&logoColor=white)
![SVG](https://img.shields.io/badge/SVG-Vector-FFB13B?style=flat-square&logo=svg&logoColor=black)


# React use() Hook Demo

A demonstration project showcasing the experimental `use()` hook in React for working with Promises.

## 🚀 Technologies

- React 18.3+
- Vite 6.0+
- JavaScript (ES6+)

## 📦 Installation

1. Clone the repository:
```bash
git clone github.com/mihuilsu/homework-41
cd homework-41
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🏗️ Project Structure
```
homework-41/
├── src/
│   ├── components/
│   │   ├── MessageComponent.jsx    # Component using use() hook
│   │   └── ErrorBoundary.jsx       # Error handling component
│   ├── utils/
│   │   └── fetchMessage.js         # Promise-returning function
│   ├── App.jsx                     # Main application component
│   ├── main.jsx                    # Entry point
│   └── index.css                   # Global styles
├── public/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 Features

- ✅ Implementation of the `use()` hook for Promise handling
- ✅ Suspense for loading state management
- ✅ Error Boundary for error handling
- ✅ Simulated asynchronous server request
- ✅ Responsive design
- ✅ Clean, modular code structure

## 📖 How It Works

1. **Promise Creation**: The `fetchMessage()` function returns a Promise that simulates an async API call
2. **use() Hook**: The `MessageComponent` uses the `use()` hook to unwrap the Promise value
3. **Suspense**: While the Promise is pending, Suspense displays a loading fallback
4. **Error Boundary**: If the Promise rejects, the Error Boundary catches and displays the error
5. **User Interaction**: Users can reload data to trigger a new Promise

## 🔑 Key Concepts

### The use() Hook
The `use()` hook is an experimental React hook that allows you to read the value of a Promise or Context. Unlike other hooks:
- Can be called conditionally
- Can be called inside loops
- Integrates with Suspense for loading states
- Works with Error Boundaries for error handling

### Suspense Integration
```javascript
<Suspense fallback={<Loading />}>
  <ComponentUsingUseHook />
</Suspense>
```

### Error Handling
```javascript
<ErrorBoundary>
  <ComponentThatMightThrow />
</ErrorBoundary>
```

## 🌐 Deployment

### Vercel
```bash
npm install -g vercel
vercel login
vercel
```

### Netlify
```bash
npm run build
# Upload the 'dist' folder to netlify.com
```

Or use the Netlify CLI:
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

## 📝 Build for Production
```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## 🧪 Testing the Application

1. Start the dev server: `npm run dev`
2. Click "Load New Data" to fetch new data
3. Observe the loading state (Suspense fallback)
4. See the result displayed (90% success rate)
5. Occasionally encounter errors (10% chance) handled by Error Boundary

## 📚 Learning Resources

- [React Documentation - use()](https://react.dev/reference/react/use)
- [Suspense Documentation](https://react.dev/reference/react/Suspense)
- [Error Boundaries](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)

## 📄 License

MIT License