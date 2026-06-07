import { useEffect, useState, useRef } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useInView } from 'framer-motion';
import HomePage from './HomePage';
import AboutPage from './AboutAs';
import ServicesPage from './ServicesPage';
import ContactPage from './ContactsPage';
import Testimonials from '../components/Testimonials';
import Seo from '../Seo';

/* ─── Count-up hook ─────────────────────────── */
function useCountUp(target, duration = 1200) {
    const [count, setCount] = useState(0);
    const [started, setStarted] = useState(false);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 });

    useEffect(() => {
        if (isInView) setStarted(true);
    }, [isInView]);

    useEffect(() => {
        if (!started) return;
        let startTime = null;
        const step = (ts) => {
            if (!startTime) startTime = ts;
            const progress = Math.min((ts - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }, [started, target, duration]);

    return { count, ref };
}

function StatItem({ target, suffix, label, icon }) {
    const { count, ref } = useCountUp(target);
    return (
        <div ref={ref} className="flex flex-col items-center gap-1">
            <span className="text-4xl mb-1">{icon}</span>
            <span className="text-3xl md:text-4xl font-extrabold text-white tabular-nums">
                {count.toLocaleString()}{suffix}
            </span>
            <span className="text-white/70 text-sm font-semibold uppercase tracking-wide">{label}</span>
        </div>
    );
}

/* ─── Stats Band ─────────────────────────────── */
function StatsBand() {
    const stats = [
        { target: 6, suffix: '+', label: 'Years of Experience', icon: '🏆' },
        { target: 5000, suffix: '+', label: 'Students Guided', icon: '🎓' },
        { target: 50, suffix: '+', label: 'Partner Universities', icon: '🏫' },
        { target: 20, suffix: '+', label: 'Countries Reached', icon: '🌍' },
    ];
    return (
        <div className="bg-gradient-to-r from-[#1a2744] via-[#2C3F63] to-[#1e3a5f] py-12 px-6">
            <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {stats.map((s) => <StatItem key={s.label} {...s} />)}
            </div>
        </div>
    );
}

/* ─── Section Wave Divider ───────────────────── */
function WaveDivider({ fromColor = '#ffffff', toColor = '#E4F1FA', flip = false }) {
    return (
        <div className={`relative overflow-hidden ${flip ? 'rotate-180' : ''}`} style={{ height: 60, background: fromColor }}>
            <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
                <path d="M0,0 C300,60 900,60 1200,0 L1200,60 L0,60 Z" fill={toColor} />
            </svg>
        </div>
    );
}

/* ─── Mid-page CTA Strip ─────────────────────── */
function CTAStrip() {
    return (
        <div className="bg-[#F48E20] py-14 px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
                Ready to Start Your Journey?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
                Join thousands of students who trusted Brightway Consultancy to shape their future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                    to="/apply"
                    className="group relative px-10 py-4 font-extrabold bg-white text-[#F48E20] rounded-2xl hover:scale-105 transition-all duration-300 shadow-xl overflow-hidden"
                >
                    <span className="relative z-10 flex items-center justify-center gap-2">✦ Apply Now →</span>
                    <div className="absolute inset-0 bg-[#F48E20]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
                <Link
                    to="/bookconsulting"
                    className="px-10 py-4 font-bold border-2 border-white text-white rounded-2xl hover:bg-white hover:text-[#F48E20] hover:scale-105 transition-all duration-300"
                >
                    Book a Free Consultation
                </Link>
            </div>
        </div>
    );
}

/* ─── Main LandingPage ───────────────────────── */
const LandingPage = () => {
    const { hash } = useLocation();

    useEffect(() => {
        if (!hash) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        // Retry until the section element is in the DOM (child sections may
        // still be loading their API data when this fires).
        const sectionId = hash.substring(1);
        let attempts = 0;
        const MAX = 12; // up to ~1.2 s of retrying

        const tryScroll = () => {
            const el = document.getElementById(sectionId);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
            } else if (attempts < MAX) {
                attempts += 1;
                setTimeout(tryScroll, 100);
            }
        };

        // Small initial delay to let React finish the first paint
        setTimeout(tryScroll, 80);
    }, [hash]);

    return (
        <>
            <Seo
                title="Brightway Consultancy — Your Trusted Study Abroad Partner"
                description="Brightway Consultancy helps students worldwide achieve their academic goals through expert guidance, unwavering support, and personalized consultancy services."
                type="website"
            />

            {/* HOME section */}
            <HomePage isSection />

            {/* Stats counter between Home and About */}
            <StatsBand />

            {/* ABOUT section */}
            <AboutPage isSection />

            {/* Wave + CTA strip between About and Services */}
            <WaveDivider fromColor="#ffffff" toColor="#F48E20" />
            <CTAStrip />
            <WaveDivider fromColor="#F48E20" toColor="#F8FAFC" flip />

            {/* SERVICES section */}
            <ServicesPage isSection />

            {/* TESTIMONIALS */}
            <section className="bg-[#E4F1FA] py-16 px-6">
                <div className="max-w-6xl mx-auto text-center mb-10">
                    <span className="inline-block bg-white/60 text-[#2C3F63] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
                        Student Stories
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-[#2C3F63]">What Our Students Say</h2>
                </div>
                <div className="max-w-6xl mx-auto">
                    <Testimonials />
                </div>
            </section>

            {/* CONTACT section */}
            <WaveDivider fromColor="#E4F1FA" toColor="#2C3F63" />
            <ContactPage isSection />
        </>
    );
};

export default LandingPage;
