import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { WelcomePage } from '../pages/onboarding/WelcomePage'
import { RegisterPage } from '../pages/onboarding/RegisterPage'
import { LoginPage } from '../pages/onboarding/LoginPage'
import { VerifyEmailPage } from '../pages/onboarding/VerifyEmailPage'

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<WelcomePage />} />
        <Route path='/register' element={<RegisterPage />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/verify-email' element={<VerifyEmailPage />} />
      </Routes>
    </BrowserRouter>
  )
}
