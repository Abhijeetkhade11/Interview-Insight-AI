import {createBrowserRouter} from 'react-router';
import Login from './features/auth/pages/Login';
import Register from './features/auth/pages/Register';
import Protected from './features/auth/components/protected';
import Dashboard from './features/interview/pages/Dashboard';
import CreateInterview from './features/interview/pages/CreateInterview';
import History from './features/interview/pages/History';
import Interview from './features/interview/pages/Interview';
import Practice from './features/interview/pages/Practice';
import AuthCheck from './features/auth/components/authcheck';


export const router = createBrowserRouter([
    {
        path: '/login',
        element:<AuthCheck> <Login /></AuthCheck>
    },
    {
        path: '/register',
        element: <AuthCheck> <Register /></AuthCheck>
    },
    {
        path: '/',
        element: <Protected> <Dashboard /> </Protected>
    },
    {
        path: '/create',
        element: <Protected> <CreateInterview /> </Protected>
    },
    {
        path: '/history',
        element: <Protected> <History /> </Protected>
    },
    {
        path: '/interview/:interviewId',
        element: <Protected> <Interview /> </Protected>
    },
    {
        path: '/practice/:interviewId',
        element: <Protected> <Practice /> </Protected>
    }
])