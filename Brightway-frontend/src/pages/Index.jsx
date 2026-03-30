import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import TheHeader from "../components/TheHeader"
import TheFooter from '../components/TheFooter'
import { Outlet, useLocation } from "react-router-dom"
import { apiCall } from "../utils"
import { actions } from '../store'
import { useDispatch } from "react-redux"

// Scroll to top on route change, but skip when navigating to a hash section
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [pathname, hash])
  return null
}

const Index = () => {
  const dispatch = useDispatch()
  const location = useLocation()


  useEffect(() => {
    const res = async () => {
      try {
        dispatch(actions.loadingAction.setIsLoading(true))
        const res = await apiCall.get(`/testimonials`)
        if (res.status === 200) {
          dispatch(actions.testimonialAction.setTestimonials(res.data))
        }
      } catch (error) {
        console.error("Failed to fetch testimonials", error)
      } finally {
        dispatch(actions.loadingAction.setIsLoading(false))
      }
    }
    res()
  }, [dispatch])

  return (
    <>
      <ScrollToTop />
      <TheHeader />

      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          <Outlet />
        </motion.div>
      </AnimatePresence>
      <TheFooter />
    </>
  )
}

export default Index
