import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import "tailwindcss";
import 'bootstrap/dist/css/bootstrap.min.css';
import App from './App.jsx'
import { BrowserRouter } from 'react-router';
import ReactDOM from "react-dom/client";

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
