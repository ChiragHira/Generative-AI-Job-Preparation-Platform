import {createBrowserRouter} from 'react-router'
import Login from './features/auth/pages/Login'
import Registor from './features/auth/pages/Registor'
import Protected from './features/auth/components/Protected'
import Home from './features/interview/pages/Home'
import Interview from './features/interview/pages/Interview'

export const router = createBrowserRouter([
    {
        path:"/",
        element: <Protected><Home/></Protected>
    },


    {
        path:"/interview/:interviewId",
        element:<Protected><Interview/></Protected>
    },

    {
        path: '/login',
        element: <Login />
    },
    {   path: '/register',
        element: <Registor />
    }
])