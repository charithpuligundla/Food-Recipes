import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import React from 'react'
import './index.css'
import App from './App.jsx'
import Home from './home.jsx'
import { BrowserRouter,Link,Routes,Route} from 'react-router-dom'
import Information from './information.jsx'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
    <nav>
        <Link to='/App' className='navlink'>Recipes</Link>
        <Link to='/' className='navlink'>Home</Link>
                </nav>
                <Routes>
        <Route path='/App' element={<App />} />
        <Route path='/' element={<Home />} />
        <Route path='/Information/:id' element={<Information />} />

            </Routes>
      
    </BrowserRouter>
  </React.StrictMode>
)
