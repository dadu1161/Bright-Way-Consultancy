import WhyChooseUs from "../components/WhayChooseUs";
import Testimonials from "../components/Testimonials";
import Packages from "../components/Packages";
import HomeTeams from "../components/HomeTeam";
import { Link } from "react-router-dom";
import hero from "../assets/hero.svg";
import Seo from "../Seo";
import Section from "../components/Section";

function DashboardCta() {
  const isLoggedIn = !!localStorage.getItem("token");
  return (
    <Link
      to={isLoggedIn ? "/dashboard" : "/login"}
      state={isLoggedIn ? undefined : { from: "/dashboard", message: "Sign in to view your application progress." }}
      className="min-h-[48px] flex items-center justify-center px-6 sm:px-8 py-3.5 text-[#2C3F63] font-bold border-2 border-[#2C3F63]/30 bg-white/40 backdrop-blur-sm rounded-2xl hover:bg-[#2C3F63] hover:text-white hover:border-[#2C3F63] transition-all duration-300 text-center text-sm sm:text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F48E20] focus-visible:ring-offset-2"
    >
      {isLoggedIn ? "My Dashboard" : "Sign In to Track Progress"}
    </Link>
  );
}

export default function Home({ isSection = false }) {
  return (
    <div id="home">
      {!isSection && (
        <Seo
          title="Brightway Consultancy"
          description="Welcome to Brightway Consultancy, your trusted partner in higher education."
          type="website"
        />
      )}

      <div>
        <main>
          {/* ── Hero Section ── */}
          <Section>
            <div className="relative bg-[#E4F1FA] pt-24 md:pt-28 overflow-hidden">
              {/* Decorative background blur shapes */}
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-200/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-200/40 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

              <div className="relative w-full flex flex-col xl:flex-row xl:items-center px-4 md:px-8 xl:px-12 py-8 xl:py-12 gap-6 xl:gap-0">
                {/* Left copy */}
                <div className="flex flex-col gap-5 xl:flex-[.45] z-10">
                  <div className="inline-flex items-center gap-2 bg-white/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/60 w-fit mb-2">
                    <span className="w-2 h-2 rounded-full bg-[#F48E20] animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2C3F63]">Empowering Futures</span>
                  </div>

                  <div className="flex flex-col">
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tight leading-[0.95]">
                      <span className="text-[#F48E20]">Your Trusted</span><br />
                      <span className="text-[#2C3F63]">Partner</span>
                    </h1>
                  </div>

                  <p className="text-xl md:text-2xl font-medium text-[#F48E20] leading-snug">
                    Study abroad &amp; enhance your career prospects.
                  </p>

                  <div className="bg-white/30 backdrop-blur-md border border-white/60 p-6 rounded-3xl shadow-xl max-w-xl">
                    <p className="text-[#2C3F63] text-lg leading-relaxed">
                      <span className="font-bold text-[#F48E20]">Brightway</span> is your dedicated education partner, offering personalized
                      guidance and unwavering support for studying abroad. Unlock new
                      opportunities and confidently shape your future with us.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 mt-4">
                    <Link
                      to="/apply"
                      className="group relative min-h-[48px] flex items-center justify-center px-8 sm:px-10 py-3.5 text-white font-extrabold bg-gradient-to-r from-[#F48E20] to-[#f5a142] rounded-2xl transition-all duration-300 shadow-2xl shadow-orange-400/40 text-center overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F48E20] focus-visible:ring-offset-2"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        ✦ Apply Now
                        <span className="text-xl">→</span>
                      </span>
                      <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </Link>
                    <DashboardCta />
                  </div>
                </div>

                {/* Right image — takes up more of the viewport */}
                <div className="w-full xl:flex-[.55] flex items-end justify-center z-10 overflow-hidden">
                  <img
                    src={hero}
                    alt="Students studying abroad"
                    className="w-full h-auto xl:max-h-[85vh] object-contain transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </Section>

          {/* ── Packages ── */}
          <Section>
            <Packages />
          </Section>
        </main>

        {/* Conditionally Render Lower Sections */}
        {!isSection && (
          <>
            {/* ── Why Choose Us ── */}
            <Section>
              <div className="py-14 bg-[#E4F1FA] text-center">
                <span className="inline-block bg-white/60 text-[#2C3F63] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 border border-[#2C3F63]/10">
                  Our Core Values
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#2C3F63] tracking-tight">
                  Why Choose Us?
                </h2>
                <p className="text-gray-500 mt-2 text-sm mb-2">
                  The values that set us apart
                </p>
                <div className="mt-3 mb-6 mx-auto w-14 h-1 rounded-full bg-[#F48E20]" />
                <WhyChooseUs />
              </div>
            </Section>

            {/* ── Team ── */}
            <Section>
              <HomeTeams />
            </Section>

            {/* ── Testimonials ── */}
            <Section>
              <div className="bg-[#E4F1FA] pb-20">
                <div className="w-11/12 mx-auto">
                  <div className="text-center py-10 md:py-16">
                    <h2 className="text-3xl font-bold text-[#2C3F63] sm:text-4xl xl:text-5xl">
                      Our Testimonials
                    </h2>
                    <p className="text-gray-500 mt-2 text-sm">What our students say</p>
                  </div>
                  <Testimonials />
                </div>
              </div>
            </Section>
          </>
        )}
      </div>
    </div>
  );
}
