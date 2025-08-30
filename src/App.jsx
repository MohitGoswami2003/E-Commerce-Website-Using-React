
import { Outlet } from 'react-router-dom'
import './App.css'
import NavbarItems from './components/NavbarItems'
import Footer from './components/Footer'




function App() {
  
  return (
    <>
    <NavbarItems/>
    <div className='min-vh-100'>
      <Outlet/>
    </div>
     
     <Footer/>
     
    </>
  )
}

export default App
