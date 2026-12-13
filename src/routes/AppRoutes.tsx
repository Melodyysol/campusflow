import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { WelcomePage } from '../pages/onboarding/WelcomePage'
import { RegisterPage } from '../pages/onboarding/RegisterPage'
import { LoginPage } from '../pages/onboarding/LoginPage'
import { VerifyEmailPage } from '../pages/onboarding/VerifyEmailPage'
import { UniversityPage } from '../pages/onboarding/UniversityPage'
import { AcademicDetailsPage } from '../pages/onboarding/AcademicDetailsPage'
import { InterestsPage } from '../pages/onboarding/InterestsPage'
import { OnboardingCompletePage } from '../pages/onboarding/OnboardingCompletePage'

import { DashboardLayout } from '../layouts/DashboardLayout'
import { DashboardPage } from '../pages/dashboard/DashboardPage'

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path='/' element={<WelcomePage />} />
        <Route path='/register' element={<RegisterPage />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/verify-email' element={<VerifyEmailPage />} />

        {/* Onboarding routes */}
        <Route path='/onboarding/university' element={<UniversityPage />} />
        <Route
          path='/onboarding/academic-details'
          element={<AcademicDetailsPage />}
        />
        <Route path='/onboarding/interests' element={<InterestsPage />} />
        <Route
          path='/onboarding/complete'
          element={<OnboardingCompletePage />}
        />

        {/* Dashboard routes */}
        <Route path='/dashboard' element={<DashboardLayout />}>
          <Route index element={<DashboardPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
