import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
 
import { createBrowserRouter, RouterProvider } from 'react-router';
import RootLayout from './Layout/RootLayout.jsx';
import InstalledApp from './pages/homepage/installedApps/InstalledApp.jsx';
import Apps from './pages/homepage/apps/Apps.jsx';
import ErrorPage from './pages/homepage/ErorPage/ErrorPage.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout/>,
    children : [{
  // path :"/",
  index : true ,
  element : <h3> homepage</h3> ,

    },
    {
      path : "/apps",
      element : <Apps/> ,
    } ,
    {
      path : "/installedApps",
      element:<InstalledApp/> ,
    } ,


    ],
    errorElement : <ErrorPage/>,
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router} />
  </StrictMode>,
)
