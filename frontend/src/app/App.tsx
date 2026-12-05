//import './App.css'
import './main.css'
import { createBrowserRouter, RouterProvider } from 'react-router';
import AppLayout from './layouts/AppLayout';
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';

const router = createBrowserRouter([ 
    {
	path: "/login",
	element: <LoginPage />,
    },
    {
	path: "/",
	element: <AppLayout />,
	children: [
	    { index: true, element: <HomePage />},
	],
    },
]); 

export default function App() {
    return <RouterProvider router={router} />
}
