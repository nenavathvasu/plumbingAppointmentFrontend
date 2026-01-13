import React from 'react'
import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'                     // Home page
import Plumbers from './pages/Plumbers'             // Renamed from Doctors
import Login from './pages/Login'
import About from './pages/About'                   // About Plumber service
import Contact from './pages/Contact'               // Contact Plumber service
import Booking from './pages/Booking'               // Renamed from Appointment
import MyBookings from './pages/MyBookings'         // Renamed from MyAppointments
import MyProfile from './pages/MyProfile'
import Footer from './components/Footer'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Verify from './pages/Verify'

const App = () => {
  return (
    <div className='mx-4 sm:mx-[10%]'>
      <ToastContainer />
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/plumbers' element={<Plumbers />} />                    {/* Formerly /doctors */}
        <Route path='/plumbers/:speciality' element={<Plumbers />} />       {/* Formerly /doctors/:speciality */}
        <Route path='/login' element={<Login />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/booking/:plumberId' element={<Booking />} />           {/* Formerly /appointment/:docId */}
        <Route path='/my-bookings' element={<MyBookings />} />               {/* Formerly /my-appointments */}
        <Route path='/my-profile' element={<MyProfile />} />
        <Route path='/verify' element={<Verify />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
