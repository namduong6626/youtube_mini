import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { initLocalStorage } from './localStorage'

// Khởi tạo dữ liệu hệ thống ngay khi load trang
initLocalStorage();

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)
