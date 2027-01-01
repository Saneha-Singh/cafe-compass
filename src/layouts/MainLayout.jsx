
import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'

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
    <>

      <Navbar />

      <Outlet />

    </>
  )
}

export default MainLayout
