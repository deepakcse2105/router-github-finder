import { Children, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import Home from './components/Home/home.jsx'
import About from './components/About/about.jsx'
import Contact from './components/Contact_us/contact_us.jsx'
import User from './components/User/user.jsx'
import Github from './components/Github_follower/github.jsx'



const router = createBrowserRouter  ([{
path : '/',
element : <App />,
children : [
  {
    path : "",
    element : <Home />
  },
  {
    path : "about",
    element : <About />
  },{

    path : "contact_us",
    element : <Contact />
  },
  
  {
    path: "user/:userid",
    element: <User />
  },
  {

    path : "github/:username",
    element : <Github />
   
  }
  
]

}])

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <RouterProvider router={router} />
  </StrictMode>,
)
