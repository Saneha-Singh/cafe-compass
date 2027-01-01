
import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function MainLayout() {

  const { pathname } = useLocation()

  useEffect(() => {

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    })

  }, [pathname])

  return (
    <div className="min-h-screen flex flex-col">

      <Navbar />

      <div className="flex-1">

        <Outlet />

      </div>

      <Footer />

    </div>
  )
}

export default MainLayout
