import { Routes, Route } from 'react-router-dom'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import LoginPage from './Components/AdminProcess/Login Page/LoginPage'
import Dashboard from './Components/AdminProcess/Admin/Dashboard'
import Registeration from './Components/AdminProcess/RegisterationPage/Registeration'
// import ShopInfo from './Components/AdminProcess/ShopInfo/ShopInfo'

// import StudentDashboard from './Components/StudentProcess/StudentDashboard/Dashboard'
import Studentinfo from './Components/StudentProcess/StudentInfo/Studentinfo'
import StudentShopInfo from './Components/StudentProcess/ShopInformations/ShopInformation'
import StudentActivities from './Components/StudentProcess/StuActivities/StudentActivities'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/registration" element={<Registeration />} />
      {/* <Route path="/shop-info" element={<ShopInfo />} /> */}



      
      {/* <Route path="/student-dashboard" element={<StudentDashboard />} /> */}
      <Route path="/student-activities" element={<StudentActivities />} />
      <Route path="/student-shop" element={<StudentShopInfo />} />
      <Route path="/student-info" element={<Studentinfo />} />
    </Routes>
  )
}

export default App
