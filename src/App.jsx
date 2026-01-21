import { BrowserRouter, Routes, Route } from 'react-router-dom'
import RegisterPage from './componets/index.jsx'
import LoginPage from './componets/login.jsx'
import ForgotPasswordPage from './componets/forgot-password.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
