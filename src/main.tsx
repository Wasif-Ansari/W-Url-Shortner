import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
// import { BrowserRouter } from 'react-router-dom'
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Blog from './Components/Blog.tsx'
import BlogDetail from './Components/BlogDetail.tsx'
import About from './Components/About.tsx'
import Contact from './Components/Contact.tsx'
import Services from './Components/Services.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <Routes>
  <Route path='/' element= {<App/>}  />
  <Route path='/about' element= {<About/>}  />
        <Route path='/blog' element= {<Blog/>}  />  
        <Route path="/blog/:id" element={<BlogDetail />} />
  <Route path="/contact" element={<Contact />} />
  <Route path="/services" element={<Services />} />

      </Routes>
    
    </Router>
  </StrictMode>,
)
