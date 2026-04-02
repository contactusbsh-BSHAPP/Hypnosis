import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css';

import RoleSelection from './RoleSelection'
import Login from './Login'        
import Signup from './Signup'      
import ForgotPassword from './ForgotPassword'
import AstroPradeepKumar from './AstroPradeepKumar';
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RoleSelection />} />
        <Route path="/login" element={<Login />} />     
        <Route path="/signup" element={<Signup />} />   
        <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/astro-pradeep-kumar" element={<AstroPradeepKumar />} />

      </Routes>
    </BrowserRouter>
  </StrictMode>
)