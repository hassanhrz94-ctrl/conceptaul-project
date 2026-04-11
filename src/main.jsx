import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
 
import { createBrowserRouter, RouterProvider } from 'react-router';
import RootLayout from './Layout/RootLayout.jsx';
import InstalledApp from './pages/homepage/installedApps/InstalledApp.jsx';
import Apps from './pages/homepage/apps/Apps.jsx';
import ErrorPage from './pages/homepage/ErorPage/ErrorPage.jsx';
import Homepage from './pages/homepage/Homepage.jsx';
import AppDetails from './appDetails/AppDetails.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout/>,
    children : [{
  // path :"/",
  index : true ,
  element : <Homepage/> ,
  loader: ()=> fetch("/data.json"),

    },
    {
      path : "/apps",
      element : <Apps/> ,
      loader: ()=> fetch("/data.json"),

      
    } ,

    {
      path : "/installedApps",
      element:<InstalledApp/> ,
    } ,
  {
    path:"/apps/:id",
    element:<AppDetails/>,
    loader:()=> fetch("/data.json"),
  }


    ],
    errorElement : <ErrorPage/>,
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router} />
  </StrictMode>,
)
