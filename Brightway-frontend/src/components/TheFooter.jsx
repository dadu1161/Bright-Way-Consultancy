import { FaFacebookSquare } from "@react-icons/all-files/fa/FaFacebookSquare";
import { ImTelegram } from "@react-icons/all-files/im/ImTelegram";
import { FaInstagramSquare } from "@react-icons/all-files/fa/FaInstagramSquare";
import { SiTiktok } from "@react-icons/all-files/si/SiTiktok";
import { IoLogoYoutube } from "@react-icons/all-files/io/IoLogoYoutube";
import { HiOutlineMail } from "@react-icons/all-files/hi/HiOutlineMail";
import { GoLocation } from "@react-icons/all-files/go/GoLocation";
import { FiPhoneIncoming } from "@react-icons/all-files/fi/FiPhoneIncoming";
import logo from "../assets/brightway_consultancy.svg";
import { Link } from "react-router-dom";
import { Accordion, AccordionDetails, AccordionSummary } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const TheFooter = () => {
    return (
        <footer className="w-full bg-[#1a2744] text-white pt-16 pb-8 border-t-[6px] border-[#FCB102]">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Desktop Layout */}
                <div className="hidden lg:grid lg:grid-cols-12 gap-12 mb-16">

                    {/* Column 1: Brand & Socials */}
                    <div className="col-span-4 flex flex-col items-start">
                        <Link to="/">
                            <img className="w-auto h-24 mb-6 hover:opacity-90 transition-opacity" src={logo} alt="Brightway Logo" />
                        </Link>
                        <p className="text-gray-300 text-sm leading-relaxed mb-8 pr-4">
                            Empowering students worldwide to achieve their educational dreams through expert guidance, personalized consultancy, and steadfast support.
                        </p>
                        <div className="flex items-center space-x-3">
                            <a href="https://www.facebook.com/brightwayconsultancy" target="_blank" rel="noreferrer" className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:-translate-y-1">
                                <FaFacebookSquare size={20} />
                            </a>
                            <a href="https://t.me/brightwayconsultancy" target="_blank" rel="noreferrer" className="flex items-center justify-center w-10 h-10 rounded-full bg-sky-500/20 text-sky-400 hover:bg-sky-500 hover:text-white transition-all duration-300 transform hover:-translate-y-1">
                                <ImTelegram size={18} />
                            </a>
                            <a href="https://www.instagram.com/brightwayconsultancy/" target="_blank" rel="noreferrer" className="flex items-center justify-center w-10 h-10 rounded-full bg-pink-500/20 text-pink-400 hover:bg-gradient-to-tr hover:from-yellow-400 hover:to-pink-600 hover:text-white transition-all duration-300 transform hover:-translate-y-1">
                                <FaInstagramSquare size={20} />
                            </a>
                            <a href="https://www.tiktok.com/@brightwayconsultancy" target="_blank" rel="noreferrer" className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-500/20 text-gray-300 hover:bg-black hover:text-white transition-all duration-300 transform hover:-translate-y-1">
                                <SiTiktok size={18} />
                            </a>
                            <a href="https://www.youtube.com/@brightwayconsultancy" target="_blank" rel="noreferrer" className="flex items-center justify-center w-10 h-10 rounded-full bg-red-600/20 text-red-500 hover:bg-red-600 hover:text-white transition-all duration-300 transform hover:-translate-y-1">
                                <IoLogoYoutube size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="col-span-3">
                        <h3 className="text-lg font-bold uppercase tracking-wider mb-6 text-[#FCB102]">Quick Links</h3>
                        <ul className="space-y-4">
                            <li>
                                <Link to="/" className="text-gray-300 hover:text-[#FCB102] transition-colors duration-200">Home</Link>
                            </li>
                            <li>
                                <Link to="/#about" className="text-gray-300 hover:text-[#FCB102] transition-colors duration-200">About Us</Link>
                            </li>
                            <li>
                                <Link to="/#services" className="text-gray-300 hover:text-[#FCB102] transition-colors duration-200">Services</Link>
                            </li>
                            <li>
                                <Link to="/blog" className="text-gray-300 hover:text-[#FCB102] transition-colors duration-200">Blog</Link>
                            </li>
                            <li>
                                <Link to="/#contact" className="text-gray-300 hover:text-[#FCB102] transition-colors duration-200">Contact</Link>
                            </li>
                            <li>
                                <Link to="/agreement" className="text-gray-300 hover:text-[#FCB102] transition-colors duration-200">Privacy Policy</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Contact Info */}
                    <div className="col-span-5">
                        <h3 className="text-lg font-bold uppercase tracking-wider mb-6 text-[#FCB102]">Get In Touch</h3>
                        <div className="space-y-6">
                            <div>
                                <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Ethiopia Office</h4>
                                <div className="flex items-start text-gray-300 mb-2">
                                    <GoLocation className="mt-1 mr-3 flex-shrink-0 text-[#FCB102]" size={18} />
                                    <span className="text-sm">123 Bole Road, Addis Ababa<br />Sunshine Plaza, 3rd Floor, Office 12</span>
                                </div>
                                <div className="flex items-start text-gray-300">
                                    <FiPhoneIncoming className="mt-0.5 mr-3 flex-shrink-0 text-[#FCB102]" size={18} />
                                    <span className="text-sm">+251 900 000 001<br />+251 900 000 002<br />+251 900 000 003</span>
                                </div>
                            </div>

                            <div>
                                <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">USA Office</h4>
                                <div className="flex items-start text-gray-300 mb-2">
                                    <GoLocation className="mt-1 mr-3 flex-shrink-0 text-[#FCB102]" size={18} />
                                    <span className="text-sm">456 Main Street, Suite 200<br />New York, NY 10001</span>
                                </div>
                                <div className="flex items-start text-gray-300">
                                    <FiPhoneIncoming className="mt-0.5 mr-3 flex-shrink-0 text-[#FCB102]" size={18} />
                                    <span className="text-sm">+1 (212) 000-0001<br />+1 (212) 000-0002</span>
                                </div>
                            </div>

                            <div>
                                <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Email</h4>
                                <div className="flex items-start text-gray-300">
                                    <HiOutlineMail className="mt-1 mr-3 flex-shrink-0 text-[#FCB102]" size={18} />
                                    <div className="flex flex-col text-sm">
                                        <a href="mailto:info@brightwayconsultancy.com" className="hover:text-[#FCB102] transition-colors">info@brightwayconsultancy.com</a>
                                        <a href="mailto:hello@brightwayconsultancy.com" className="hover:text-[#FCB102] transition-colors mt-1">hello@brightwayconsultancy.com</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Layout (Accordions) */}
                <div className="lg:hidden flex flex-col mb-10">
                    <div className="flex flex-col items-center text-center mb-8">
                        <img className="w-auto h-20 mb-6" src={logo} alt="Brightway Logo" />
                        <div className="flex items-center justify-center space-x-4">
                            <a href="https://www.facebook.com/brightwayconsultancy" className="text-blue-500 hover:text-white transition-colors"><FaFacebookSquare size={24} /></a>
                            <a href="https://t.me/brightwayconsultancy" className="text-sky-400 hover:text-white transition-colors"><ImTelegram size={22} /></a>
                            <a href="https://www.instagram.com/brightwayconsultancy/" className="text-pink-500 hover:text-white transition-colors"><FaInstagramSquare size={24} /></a>
                            <a href="https://www.tiktok.com/@brightwayconsultancy" className="text-gray-400 hover:text-white transition-colors"><SiTiktok size={22} /></a>
                            <a href="https://www.youtube.com/@brightwayconsultancy" className="text-red-500 hover:text-white transition-colors"><IoLogoYoutube size={24} /></a>
                        </div>
                    </div>

                    <Accordion
                        disableGutters
                        sx={{
                            backgroundColor: "transparent",
                            color: "white",
                            boxShadow: "none",
                            "&:before": { display: "none" },
                            borderBottom: "1px solid rgba(255,255,255,0.1)"
                        }}
                    >
                        <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: "#FCB102" }} />}>
                            <p className="uppercase text-md font-bold tracking-wider text-[#FCB102]">Quick Links</p>
                        </AccordionSummary>
                        <AccordionDetails sx={{ paddingBottom: 3 }}>
                            <ul className="space-y-4">
                                <li><Link to="/" className="text-gray-300 text-sm hover:text-white">Home</Link></li>
                                <li><Link to="/#about" className="text-gray-300 text-sm hover:text-white">About Us</Link></li>
                                <li><Link to="/#services" className="text-gray-300 text-sm hover:text-white">Services</Link></li>
                                <li><Link to="/blog" className="text-gray-300 text-sm hover:text-white">Blog</Link></li>
                                <li><Link to="/#contact" className="text-gray-300 text-sm hover:text-white">Contact</Link></li>
                                <li><Link to="/agreement" className="text-gray-300 text-sm hover:text-white">Privacy Policy</Link></li>
                            </ul>
                        </AccordionDetails>
                    </Accordion>

                    <Accordion
                        disableGutters
                        sx={{
                            backgroundColor: "transparent",
                            color: "white",
                            boxShadow: "none",
                            "&:before": { display: "none" },
                            borderBottom: "1px solid rgba(255,255,255,0.1)"
                        }}
                    >
                        <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: "#FCB102" }} />}>
                            <p className="uppercase text-md font-bold tracking-wider text-[#FCB102]">Contact Information</p>
                        </AccordionSummary>
                        <AccordionDetails sx={{ paddingBottom: 3 }}>
                            <div className="space-y-6">
                                <div>
                                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Ethiopia Office</h4>
                                    <div className="flex items-start text-gray-300 mb-2">
                                        <GoLocation className="mt-0.5 mr-3 flex-shrink-0 text-[#FCB102]" size={16} />
                                        <span className="text-xs">123 Bole Road, Addis Ababa<br />Sunshine Plaza, 3rd Floor, Office 12</span>
                                    </div>
                                    <div className="flex items-start text-gray-300">
                                        <FiPhoneIncoming className="mt-0.5 mr-3 flex-shrink-0 text-[#FCB102]" size={16} />
                                        <span className="text-xs">+251 900 000 001<br />+251 900 000 002<br />+251 900 000 003</span>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">USA Office</h4>
                                    <div className="flex items-start text-gray-300 mb-2">
                                        <GoLocation className="mt-0.5 mr-3 flex-shrink-0 text-[#FCB102]" size={16} />
                                        <span className="text-xs">456 Main Street, Suite 200<br />New York, NY 10001</span>
                                    </div>
                                    <div className="flex items-start text-gray-300">
                                        <FiPhoneIncoming className="mt-0.5 mr-3 flex-shrink-0 text-[#FCB102]" size={16} />
                                        <span className="text-xs">+1 (212) 000-0001<br />+1 (212) 000-0002</span>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Email Address</h4>
                                    <div className="flex flex-col text-xs text-gray-300 space-y-1">
                                        <a href="mailto:info@brightwayconsultancy.com" className="hover:text-white">info@brightwayconsultancy.com</a>
                                        <a href="mailto:hello@brightwayconsultancy.com" className="hover:text-white">hello@brightwayconsultancy.com</a>
                                    </div>
                                </div>
                            </div>
                        </AccordionDetails>
                    </Accordion>
                </div>

                {/* Copyright */}
                <div className="pt-8 border-t border-white/10 text-center">
                    <p className="text-gray-400 text-sm">
                        &copy; {new Date().getFullYear()} <span className="font-semibold text-white">Brightway Consultancy</span>. All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default TheFooter;