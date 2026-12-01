import { lazy } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';

import Loadable from 'components/Loadable';
import { selectIsAuthenticated } from 'store/authSlice';

const LoginPage = Loadable(lazy(() => import('pages/auth/Login')));
const RegisterPage = Loadable(lazy(() => import('pages/auth/Register')));
const VerifyEmail = Loadable(lazy(() => import('pages/auth/VerifyEmail')));
const TermsAndConditions = Loadable(lazy(() => import('pages/support/TermsAndConditions')));
const PrivacyPolicy = Loadable(lazy(() => import('pages/support/PrivacyPolicy')));
const LandingPage = Loadable(lazy(() => import('pages/landing/LandingPage')));
import ForgotPage from '../pages/auth/Forgot';
import ResetPassword from '../pages/auth/ResetPassword'

function GuestRoute() {
    const isAuthenticated = useSelector(selectIsAuthenticated);
    return isAuthenticated ? <Navigate to="/dashboard" replace /> : <Outlet />;
}

const LoginRoutes = {
    path: '/',
    children: [
        { path: '/', element: <LandingPage /> },   // public for everyone
        {
            element: <GuestRoute />,
            children: [
                { path: 'login', element: <LoginPage /> },
                { path: 'register', element: <RegisterPage /> },
                { path: 'verify-email', element: <VerifyEmail /> },
                {
                    path: 'forgot-password',
                    element: <ForgotPage />
                },
                {
                    path: 'reset-password',
                    element: <ResetPassword />
                }
            ]
        },
        { path: 'terms-and-conditions', element: <TermsAndConditions /> },
        { path: 'Privacy-Policy', element: <PrivacyPolicy /> },
        
    ]
};

export default LoginRoutes;