
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import ContextProvider from './ContextAPI/Context.jsx'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';

createRoot(document.querySelector('#root')).render(
  <ContextProvider>
    <BrowserRouter>
      <App />
    <ToastContainer
      position="bottom-right" 
      autoClose={1000} 
      theme="light" />
    </BrowserRouter>
  </ContextProvider>
)
