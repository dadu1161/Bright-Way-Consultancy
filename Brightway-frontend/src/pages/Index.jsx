import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import TheHeader from "../components/TheHeader"
import TheFooter from '../components/TheFooter'
import { Outlet, useLocation } from "react-router-dom"
import { apiCall, FALLBACK_TESTIMONIALS } from "../utils"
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
        if (res.status === 200 && res.data?.length) {
          dispatch(actions.testimonialAction.setTestimonials(res.data))
        } else {
          dispatch(actions.testimonialAction.setTestimonials(FALLBACK_TESTIMONIALS))
        }
      } catch (error) {
        console.error("Failed to fetch testimonials", error)
        dispatch(actions.testimonialAction.setTestimonials(FALLBACK_TESTIMONIALS))
      } finally {
        dispatch(actions.loadingAction.setIsLoading(false))
      }
    }
    res()
  }, [dispatch])

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <ScrollToTop />
      <TheHeader />

      <AnimatePresence mode="wait">
        <motion.main
          id="main-content"
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          tabIndex={-1}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <TheFooter />
    </>
  )
}

export default Index
