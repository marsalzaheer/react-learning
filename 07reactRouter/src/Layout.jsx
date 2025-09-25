import React from 'react'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import { Outlet } from 'react-router-dom'
// import AnimatedBackground from './components/AnimatedBackground/AnimatedBackground'

function Layout() {
  return (
    <>
    {/* <AnimatedBackground /> */}
    <Header/>
    <Outlet />
    <Footer />
    </>
  )
}

export default Layout