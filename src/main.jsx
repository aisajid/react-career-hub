
import { createRoot } from 'react-dom/client'
import './index.css'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Root from './components/Root/Root';
import Home from './components/Home/Home';
import { StrictMode } from 'react';
import AppliedJobs from './components/AppliedJobs/AppliedJobs';
import ErrorPage from './components/Errorpage/Errorpage';
import JobDetails from './components/JobDetails/JobDetails';
import { HelmetProvider } from 'react-helmet-async';


let router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    children:[
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/applied",
        Component: AppliedJobs,
        loader: ()=> fetch('../jobs.json'), //warning: only load data you need. do not load All the data.
      },
      {
        path: "/jobs/:id",
        Component: JobDetails,
        loader: ()=> fetch('../jobs.json'),
      }

    ]
  },

]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <HelmetProvider>
      <RouterProvider router={router} />
     </HelmetProvider>
  </StrictMode>,
)
