import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Layout from './Layout.jsx'
import { ContactUs, Home, About, UserPath, Github } from './components/index.js'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import './App.css'
import Contact from './components/ContactUs/Contactus.jsx'
import { GithubInfoLoader } from './components/Github/Github.jsx'

// const router= createBrowserRouter([
//   {
//     path: "/",
//     element : <Layout/>, // jo changes ki hain wo layout mai hongi
//     children: [     //because we have more elements jesy home ,about etc
//       {
//         path:"",
//         element: <Home />

//       }, {
//         path:"about",
//         element: <About/>   

//       },
//       {
//         path:"contact",
//         element: <ContactUs />
//       }

//     ] 
//   }
// ])

// another method
const router= createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout />}>   //header and footer layout
      <Route path='' element={<Home />}/>  //home page

      <Route path='about' element={<About />}> 
      <Route path='areeba' element={<UserPath />}/>
      
      </Route>  //means /about/areeba


      <Route path='contact' element={<ContactUs />}/>
     // in this /: is must
      <Route path='userpath/:id' element={<UserPath />}/>  


      <Route loader={GithubInfoLoader} path='github' element={<Github />}/>  





      


    </Route>

  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
