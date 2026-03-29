/* eslint-disable react/no-unescaped-entities */

import { useEffect, useRef, useState } from 'react'
import Section from '../components/Section'
import OurTeams from '../components/OurTeams'
import Testimonials from "../components/Testimonials"
import WhyChooseUs from '../components/WhayChooseUs'
import image1 from '../assets/collaboration.jpg'
import image2 from '../assets/experience.png'
import Background from '../assets/bgall.jpg'
import { apiCall } from '../utils'
import Seo from '../Seo'
import Spinner from '../components/Spinner'

/* ── Count-up hook ─────────────────────────────────────────────── */
function useCountUp(target, duration = 1800) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true) },
      { threshold: 0.4 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    let startTime = null
    const step = (ts) => {
      if (!startTime) startTime = ts
      const progress = Math.min((ts - startTime) / duration, 1)
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [started, target, duration])

  return { count, ref }
}

/* ── Individual stat item ──────────────────────────────────────── */
function StatItem({ target, suffix, label }) {
  const { count, ref } = useCountUp(target)
  return (
    <div ref={ref} className="flex flex-col items-center">
      <span className="text-3xl md:text-5xl font-extrabold text-[#2C3F63] tabular-nums">
        {count}{suffix}
      </span>
      <span className="mt-1 text-sm md:text-base font-semibold text-[#2C3F63]/80">{label}</span>
    </div>
  )
}

/* ── Stats strip ───────────────────────────────────────────────── */
function StatsStrip() {
  const stats = [
    { target: 6, suffix: '+', label: 'Years of Experience' },
    { target: 5000, suffix: '+', label: 'Students Guided' },
    { target: 50, suffix: '+', label: 'Partner Universities' },
    { target: 20, suffix: '+', label: 'Countries Reached' },
  ]
  return (
    <div className="bg-[#FCB102]">
      <div className="w-11/12 max-w-7xl mx-auto py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {stats.map((s) => (
          <StatItem key={s.label} {...s} />
        ))}
      </div>
    </div>
  )
}

/* ── Page ──────────────────────────────────────────────────────── */
const AboutPage = ({ isSection = false }) => {
  const [videoData, setVideoData] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [videoError, setVideoError] = useState("")

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        setIsLoading(true)
        setVideoError("")
        const res = await apiCall.get(`/get_video`)
        if (res.status === 200) {
          setVideoData(res.data)
        }
      } catch (error) {
        console.error("Failed to fetch about video", error)
        setVideoData({})
        setVideoError("Video is temporarily unavailable.")
      } finally {
        setIsLoading(false)
      }
    }
    fetchVideo()
  }, [])

  if (isLoading) {
    return <Spinner />
  }

  return (
    <div id="about">
      {!isSection && (
        <Seo
          title="About Us"
          description="BrightPath Consultancy is a leading education consulting firm that helps students from around the world achieve their academic goals. Since our founding in May 2018, we have been providing expert guidance and support to students remotely."
          type="website"
        />
      )}

      {/* ─── HERO ─────────────────────────────────────── */}
      <Section>
        <div className={`relative overflow-hidden bg-gradient-to-br from-[#1a2744] via-[#2C3F63] to-[#1e3a5f] ${isSection ? 'pt-16' : 'pt-24 lg:pt-36'} pb-20`}>
          {/* Lightweight decorative circles — no mix-blend or heavy blur */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full opacity-[0.09] -translate-y-1/3 translate-x-1/4 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#FCB102] rounded-full opacity-[0.08] translate-y-1/3 -translate-x-1/4 pointer-events-none" />

          <div className="w-11/12 max-w-7xl mx-auto relative z-10">
            {/* Badge */}
            <div className="flex justify-center lg:justify-start mb-6">
              <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/80 text-sm font-semibold px-4 py-2 rounded-full backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-[#FCB102] inline-block" />
                Trusted Since 2018
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight text-center lg:text-left mb-6">
              <span className="text-[#FCB102]">About</span> Brightway<br className="hidden lg:block" /> Educational Consultancy
            </h1>

            {/* Two-column body */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="bg-white/10 backdrop-blur-md border border-white/15 p-8 rounded-3xl shadow-2xl">
                <p className="text-blue-100 text-lg leading-relaxed font-medium">
                  Brightway Consultancy, a leading education consulting firm, specializes in helping students worldwide achieve their academic goals. Wherever you are in the world, Brightway Consultancy will guide you to your destination.
                </p>
                <p className="mt-5 text-blue-200/80 text-base leading-relaxed">
                  With our expert guidance and support, we make studying abroad a smooth and stress-free process. Whether you aim to study in the United States, Canada, Europe, or elsewhere, our experienced consultants will assist you in finding the right program, navigating admissions, and visa interview preparation.
                </p>
              </div>

              {videoData?.link && (
                <div className="rounded-3xl overflow-hidden border-4 border-white/20 shadow-2xl">
                  <iframe
                    width="100%"
                    height="320"
                    src={videoData.link + '?controls=0'}
                    className="w-full block"
                    title="About video"
                  />
                </div>
              )}
              {!videoData?.link && videoError && (
                <div className="rounded-3xl border border-white/20 bg-white/10 p-6 text-sm text-blue-100">
                  {videoError}
                </div>
              )}
            </div>
          </div>
        </div>
      </Section>

      {/* ─── STATS STRIP ──────────────────────────────── */}
      <Section>
        <StatsStrip />
      </Section>

      {/* ─── MISSION / VISION / VALUES ────────────────── */}
      <Section>
        <div className="bg-white py-20 md:py-28">
          <div className="w-11/12 max-w-7xl mx-auto">
            {/* Section header */}
            <div className="text-center mb-16">
              <span className="inline-block bg-[#FCB102]/15 text-[#2C3F63] text-sm font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
                Our Foundation
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-[#2C3F63] leading-tight">
                Core Philosophy
              </h2>
              <p className="mt-4 text-gray-500 text-lg max-w-2xl mx-auto">
                The principles that guide every decision we make on your educational journey.
              </p>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Mission */}
              <div className="group relative bg-gradient-to-br from-[#2C3F63] to-[#1a2744] rounded-3xl p-9 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-400 to-blue-600 rounded-t-3xl" />
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-500/10 rounded-full pointer-events-none" />
                <div className="w-14 h-14 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 text-blue-300 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
                <p className="text-blue-100/80 leading-relaxed text-base">
                  To empower individuals and institutions in their pursuit of educational excellence by providing comprehensive consultancy services — supporting informed decisions and strategies that unlock full potential.
                </p>
              </div>

              {/* Vision */}
              <div className="group relative bg-gradient-to-br from-[#2C3F63] to-[#1a2744] rounded-3xl p-9 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#FCB102] to-[#FFD54F] rounded-t-3xl" />
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#FCB102]/10 rounded-full pointer-events-none" />
                <div className="w-14 h-14 bg-[#FCB102]/20 rounded-2xl flex items-center justify-center mb-6 text-[#FCB102] group-hover:bg-[#FCB102] group-hover:text-[#2C3F63] transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
                <p className="text-blue-100/80 leading-relaxed text-base">
                  To be the leading provider of educational consultancy services — recognized for expertise, integrity, and commitment to transforming lives through education globally.
                </p>
              </div>

              {/* Values */}
              <div className="group relative bg-gradient-to-br from-[#2C3F63] to-[#1a2744] rounded-3xl p-9 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-t-3xl" />
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-teal-500/10 rounded-full pointer-events-none" />
                <div className="w-14 h-14 bg-teal-400/20 rounded-2xl flex items-center justify-center mb-6 text-teal-300 group-hover:bg-teal-400 group-hover:text-white transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Our Values</h3>
                <p className="text-blue-100/80 leading-relaxed text-base">
                  We believe in the power of collaboration, seeking partnerships with clients, educational institutions, and stakeholders to leverage collective expertise and drive positive change.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ─── 6 YEARS ──────────────────────────────────── */}
      <div className="bg-gray-50 py-20 md:py-28 border-t border-gray-100">
        <div className="w-11/12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <Section>
            <div className="relative hidden lg:block">
              <div className="absolute inset-0 bg-[#FCB102] rounded-3xl transform translate-x-5 translate-y-5 opacity-10" />
              <img src={image2} alt="Experience" className="w-full object-cover rounded-3xl shadow-2xl relative z-10" />
            </div>
          </Section>

          {/* Text */}
          <div>
            <span className="inline-block bg-[#FCB102]/15 text-[#2C3F63] text-sm font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
              Our Story
            </span>
            <Section>
              <h2 className="text-4xl md:text-5xl font-extrabold text-[#2C3F63] leading-tight mb-6">
                <span className="text-[#FCB102]">6 Years</span> of Empowering Students
              </h2>
            </Section>
            <Section>
              <p className="text-gray-600 text-lg leading-relaxed mb-5">
                For six years, we've guided students toward academic success. Our expert team provides personalized consultancy services, bridging the gap between aspirations and achievements — from university admissions to post-arrival support.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Whether selecting the right university, securing scholarships, navigating visa processes, or adapting to a new culture, we're here every step of the way.{' '}
                <span className="font-semibold text-[#2C3F63]">Join Brightway Educational Consultancy and unlock a future of possibilities.</span>
              </p>
            </Section>

            {/* Mobile image */}
            <div className="block lg:hidden mt-10">
              <img src={image2} alt="Experience" className="w-full shadow-2xl rounded-3xl" />
            </div>
          </div>
        </div>
      </div>

      {/* ─── JOIN OUR TEAM ────────────────────────────── */}
      <div className="bg-white py-20 md:py-28">
        <div className="w-11/12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <span className="inline-block bg-[#2C3F63]/10 text-[#2C3F63] text-sm font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
              Work With Us
            </span>
            <Section>
              <h2 className="text-4xl md:text-5xl font-extrabold text-[#2C3F63] leading-tight mb-6">
                Join our team and embark on a <span className="text-[#FCB102]">transformative journey</span>
              </h2>
            </Section>
            <Section>
              <p className="text-gray-600 text-lg leading-relaxed mb-5">
                Join Brightway Educational Consultancy and ignite collaboration to empower education. Our inclusive community welcomes universities, colleges, international students, and professionals who are passionate about making a lasting impact in the educational landscape.
              </p>
            </Section>
            <Section>
              <p className="text-gray-600 text-lg leading-relaxed">
                Together, we'll drive positive change, enrich programs, share diverse perspectives, inspire the next generation, and create a brighter future for learners worldwide.
              </p>
            </Section>
          </div>

          {/* Image */}
          <Section>
            <div className="relative mt-10 lg:mt-0">
              <div className="absolute inset-0 bg-[#2C3F63] rounded-3xl transform -translate-x-5 translate-y-5 opacity-10" />
              <img src={image1} className="w-full object-cover shadow-2xl rounded-3xl relative z-10" alt="Collaboration" />
            </div>
          </Section>
        </div>
      </div>

      {/* Conditionally Render Lower Sections */}
      {!isSection && (
        <>
          {/* ─── WHY CHOOSE US ────────────────────────────── */}
          <div className="bg-gray-50 pt-20 pb-0 border-t border-gray-100">
            <div className="w-11/12 max-w-7xl mx-auto">
              <div className="text-center mb-4">
                <span className="inline-block bg-[#FCB102]/15 text-[#2C3F63] text-sm font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
                  Why Choose Us
                </span>
                <Section>
                  <h2 className="text-4xl md:text-5xl font-extrabold text-[#2C3F63] leading-tight">
                    What Sets Us Apart
                  </h2>
                </Section>
                <p className="mt-4 text-gray-500 text-lg max-w-2xl mx-auto">
                  We stand apart through our unwavering commitment, deep expertise, and truly personalized approach.
                </p>
              </div>
            </div>
            <Section>
              <WhyChooseUs />
            </Section>
          </div>

          {/* ─── OUR TEAMS ────────────────────────────────── */}
          <div className="min-w-screen bg-[#4BAA96] bg-repeat bg-cover" style={{ backgroundImage: `url(${Background})` }}>
            <div className="w-11/12 mx-auto py-16">
              <Section>
                <h2 className="text-center text-3xl md:text-4xl font-extrabold py-6 text-white tracking-tight">
                  Meet Our Team
                </h2>
                <p className="text-center text-white/70 text-lg max-w-xl mx-auto mb-10">
                  Dedicated professionals committed to your academic success.
                </p>
              </Section>
              <Section>
                <OurTeams />
              </Section>
            </div>
          </div>

          {/* ─── TESTIMONIALS ─────────────────────────────── */}
          <div className="bg-white py-16 md:py-24">
            <div className="w-11/12 max-w-7xl mx-auto">
              <div className="text-center mb-12">
                <span className="inline-block bg-[#FCB102]/15 text-[#2C3F63] text-sm font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
                  Testimonials
                </span>
                <Section>
                  <h2 className="text-4xl md:text-5xl font-extrabold text-[#2C3F63] leading-tight">
                    What Our Students Say
                  </h2>
                </Section>
                <p className="mt-4 text-gray-500 text-lg max-w-2xl mx-auto">
                  Real stories from students whose lives we've helped transform.
                </p>
              </div>
              <Section>
                <Testimonials />
              </Section>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default AboutPage
