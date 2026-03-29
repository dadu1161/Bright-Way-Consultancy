import { Fragment, useState, useEffect } from "react";
import { Dialog, Popover, Transition } from "@headlessui/react";
import { HiChevronDown } from "@react-icons/all-files/hi/HiChevronDown";
import { FcMenu } from "@react-icons/all-files/fc/FcMenu";
import { FaTimes } from "@react-icons/all-files/fa/FaTimes";
import { NavLink, useLocation } from "react-router-dom";
import { apiCall } from "../utils";
import logo from "../assets/brightway_consultancy.svg";
import { actions } from "../store";
import { useDispatch, useSelector } from "react-redux";

// Custom Hook for ScrollSpy functionality
const useScrollSpy = (ids, offset = 100) => {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + offset;

      let currentActiveId = "";

      for (const id of ids) {
        const element = document.getElementById(id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            currentActiveId = id;
          }
        }
      }

      setActiveId(currentActiveId);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initialize on mount
    return () => window.removeEventListener("scroll", handleScroll);
  }, [ids, offset]);

  return activeId;
};

export default function TheHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const destinations = useSelector((state) => state.destination.destinations);
  const location = useLocation();
  const dispatch = useDispatch();

  // Track which section is currently active
  const activeSection = useScrollSpy(["home", "about", "services", "contact"]);

  // Determine if we are on the master Landing Page (root)
  const isLandingPage = location.pathname === "/";

  // Handle scroll detection for dynamic glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const getDestinations = async () => {
      try {
        const res = await apiCall.get(`/destinations`);
        if (res.status === 200 || res.status === 201) {
          dispatch(actions.destinationAction.setDestinations(res.data));
        }
      } catch (error) {
        console.error("Failed to fetch destinations", error);
      }
    };
    getDestinations();
  }, [dispatch]);

  // Dynamic styling based on scroll
  const headerClass = `fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
    ? "bg-white/80 backdrop-blur-md shadow-md py-1"
    : "bg-white/95 py-2"
    }`;

  // Helper for active navigation link styling
  const getNavLinkClass = (isActive, sectionId) => {
    const isActiveLink = isLandingPage && sectionId ? activeSection === sectionId : isActive;
    return `relative text-lg font-semibold transition-colors duration-300 ${isActiveLink ? "text-[#F48E20]" : "text-gray-700 hover:text-[#F48E20]"}`;
  };

  const getActiveIndicator = (isActive, sectionId) => {
    const isActiveLink = isLandingPage && sectionId ? activeSection === sectionId : isActive;
    return isActiveLink ? (
      <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#F48E20] rounded-full" />
    ) : null;
  };

  return (
    <Fragment>
      <header className={headerClass}>
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8"
          aria-label="Global"
        >
          {/* Logo Section */}
          <div className="flex lg:flex-1">
            <NavLink to="/" className="-m-1.5 p-1.5">
              <span className="sr-only">Brightway Consultancy</span>
              <img
                className={`transition-all duration-300 ${scrolled ? "h-14" : "h-16"
                  } w-auto`}
                src={logo}
                alt="Brightway Logo"
              />
            </NavLink>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700 transition hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Open main menu</span>
              <FcMenu className="h-7 w-7" aria-hidden="true" />
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <Popover.Group className="hidden lg:flex lg:gap-x-8 items-center overflow-x-auto nav-scrollbar pb-1">
            <NavLink to={isLandingPage ? "/#home" : "/"} className={({ isActive }) => getNavLinkClass(isActive, "home")}>
              {({ isActive }) => (
                <>
                  Home
                  {getActiveIndicator(isActive, "home")}
                </>
              )}
            </NavLink>

            <NavLink to={isLandingPage ? "/#about" : "/about"} className={({ isActive }) => getNavLinkClass(isActive, "about")}>
              {({ isActive }) => (
                <>
                  About
                  {getActiveIndicator(isActive, "about")}
                </>
              )}
            </NavLink>

            {/* Destination Dropdown */}
            <Popover className="relative">
              {({ open }) => (
                <>
                  <Popover.Button
                    className={`flex items-center gap-x-1 outline-none text-lg font-semibold transition-colors duration-300 ${open || location.pathname.includes('/destination')
                      ? "text-[#F48E20]"
                      : "text-gray-700 hover:text-[#F48E20]"
                      }`}
                  >
                    Destination
                    <HiChevronDown
                      className={`h-5 w-5 flex-none transition-transform duration-200 ${open ? "rotate-180 text-[#F48E20]" : "text-gray-400"
                        }`}
                      aria-hidden="true"
                    />
                    {getActiveIndicator(location.pathname.includes('/destination'))}
                  </Popover.Button>

                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-200"
                    enterFrom="opacity-0 translate-y-2"
                    enterTo="opacity-100 translate-y-0"
                    leave="transition ease-in duration-150"
                    leaveFrom="opacity-100 translate-y-0"
                    leaveTo="opacity-0 translate-y-2"
                  >
                    <Popover.Panel className="absolute -left-8 top-full z-10 mt-3 w-64 max-h-60 overflow-y-auto overflow-x-hidden nav-scrollbar rounded-2xl bg-white shadow-xl ring-1 ring-gray-900/5">
                      <div className="p-2">
                        {destinations?.length > 0 ? (
                          destinations.map((destination) => (
                            <Popover.Button
                              key={destination.id}
                              as={NavLink}
                              to={`/destination/${destination.id}`}
                              className="group block rounded-xl p-3 text-sm font-semibold leading-6 text-gray-900 hover:bg-orange-50 hover:text-[#F48E20] transition-colors"
                            >
                              {destination.title}
                            </Popover.Button>
                          ))
                        ) : (
                          <div className="p-3 text-sm text-gray-500">No destinations available.</div>
                        )}
                      </div>
                    </Popover.Panel>
                  </Transition>
                </>
              )}
            </Popover>

            {/* Services Dropdown */}
            <Popover className="relative">
              {({ open }) => {
                const isServicesActive = location.pathname.includes('/services') || location.pathname.includes('/programs') || (isLandingPage && activeSection === "services");
                return (
                  <>
                    <Popover.Button
                      className={`flex items-center gap-x-1 outline-none text-lg font-semibold transition-colors duration-300 ${open || isServicesActive
                        ? "text-[#F48E20]"
                        : "text-gray-700 hover:text-[#F48E20]"
                        }`}
                    >
                      Services
                      <HiChevronDown
                        className={`h-5 w-5 flex-none transition-transform duration-200 ${open ? "rotate-180 text-[#F48E20]" : "text-gray-400"
                          }`}
                        aria-hidden="true"
                      />
                      {getActiveIndicator(isServicesActive)}
                    </Popover.Button>

                    <Transition
                      as={Fragment}
                      enter="transition ease-out duration-200"
                      enterFrom="opacity-0 translate-y-2"
                      enterTo="opacity-100 translate-y-0"
                      leave="transition ease-in duration-150"
                      leaveFrom="opacity-100 translate-y-0"
                      leaveTo="opacity-0 translate-y-2"
                    >
                      <Popover.Panel className="absolute -left-8 top-full z-10 mt-3 w-56 max-h-60 overflow-y-auto overflow-x-hidden nav-scrollbar rounded-2xl bg-white shadow-xl ring-1 ring-gray-900/5">
                        <div className="p-2">
                          <Popover.Button
                            as={NavLink}
                            to={isLandingPage ? "/#services" : "/services"}
                            className="group block rounded-xl p-3 text-sm font-semibold leading-6 text-gray-900 hover:bg-orange-50 hover:text-[#F48E20] transition-colors"
                          >
                            Our Services
                          </Popover.Button>
                          <Popover.Button
                            as={NavLink}
                            to="/programs"
                            className="group block rounded-xl p-3 text-sm font-semibold leading-6 text-gray-900 hover:bg-orange-50 hover:text-[#F48E20] transition-colors"
                          >
                            Programs
                          </Popover.Button>
                        </div>
                      </Popover.Panel>
                    </Transition>
                  </>
                );
              }}
            </Popover>

            <NavLink to="/blog" className={({ isActive }) => getNavLinkClass(isActive)}>
              {({ isActive }) => (
                <>
                  Blog
                  {getActiveIndicator(isActive)}
                </>
              )}
            </NavLink>

            <NavLink to={isLandingPage ? "/#contact" : "/contact"} className={({ isActive }) => getNavLinkClass(isActive, "contact")}>
              {({ isActive }) => (
                <>
                  Contact Us
                  {getActiveIndicator(isActive, "contact")}
                </>
              )}
            </NavLink>
          </Popover.Group>

          {/* Desktop Call to Action — separated from nav links */}
          <div className="hidden lg:flex items-center gap-3 pl-8 ml-6 border-l border-gray-200">
            {/* Primary: Apply Now */}
            <NavLink
              to="/apply"
              className="rounded-full bg-gradient-to-r from-[#F48E20] to-[#f5a142] px-6 py-2.5 text-sm font-extrabold text-white shadow-lg transition-all hover:scale-105 hover:shadow-orange-400/40 whitespace-nowrap"
            >
              ✦ Apply Now
            </NavLink>
            {/* Secondary: Book Consulting */}
            <NavLink
              to="/bookconsulting"
              className="rounded-full border-2 border-[#2C3F63] px-5 py-2.5 text-sm font-bold text-[#2C3F63] transition-all hover:bg-[#2C3F63] hover:text-white whitespace-nowrap"
            >
              Book Consulting
            </NavLink>
          </div>
        </nav>

        {/* Mobile Menu Drawer */}
        <Dialog
          as="div"
          className="lg:hidden"
          open={mobileMenuOpen}
          onClose={setMobileMenuOpen}
        >
          <div className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm" />
          <Dialog.Panel className="fixed inset-y-0 right-0 z-50 w-full max-w-sm overflow-y-auto bg-white px-6 py-6 shadow-2xl sm:ring-1 sm:ring-gray-900/10">
            <div className="flex items-center justify-between">
              <NavLink to="/" className="-m-1.5 p-1.5" onClick={() => setMobileMenuOpen(false)}>
                <span className="sr-only">Brightway Consultancy</span>
                <img className="h-10 w-auto" src={logo} alt="Brightway Logo" />
              </NavLink>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-gray-700 hover:bg-gray-100 transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <FaTimes className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-8 flow-root">
              <div className="-my-6 divide-y divide-gray-100">
                <div className="space-y-2 py-6">
                  <NavLink
                    to={isLandingPage ? "/#home" : "/"}
                    className={() => `block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 transition-colors ${activeSection === 'home' && isLandingPage ? 'bg-orange-50 text-[#F48E20]' : 'text-gray-900 hover:bg-gray-50'}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Home
                  </NavLink>
                  <NavLink
                    to={isLandingPage ? "/#about" : "/about"}
                    className={() => `block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 transition-colors ${activeSection === 'about' && isLandingPage ? 'bg-orange-50 text-[#F48E20]' : 'text-gray-900 hover:bg-gray-50'}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    About
                  </NavLink>

                  {/* Mobile Destinations */}
                  <div className="pt-2 pb-2">
                    <p className="px-3 text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Destinations</p>
                    {destinations?.map((destination) => (
                      <NavLink
                        key={destination.id}
                        to={`/destination/${destination.id}`}
                        className="block rounded-lg pl-6 pr-3 py-2 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-[#F48E20] transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {destination.title}
                      </NavLink>
                    ))}
                  </div>

                  {/* Mobile Services */}
                  <div className="pt-2 pb-2">
                    <p className="px-3 text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Services & Programs</p>
                    <NavLink
                      to={isLandingPage ? "/#services" : "/services"}
                      className="block rounded-lg pl-6 pr-3 py-2 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-[#F48E20]"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Our Services
                    </NavLink>
                    <NavLink
                      to="/programs"
                      className="block rounded-lg pl-6 pr-3 py-2 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-[#F48E20]"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Programs
                    </NavLink>
                  </div>

                  <NavLink
                    to="/blog"
                    className={({ isActive }) => `block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 transition-colors ${isActive ? 'bg-orange-50 text-[#F48E20]' : 'text-gray-900 hover:bg-gray-50'}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Blog
                  </NavLink>

                  {/* Mobile Apply */}
                  <div className="pt-2 pb-2">
                    <p className="px-3 text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Apply</p>
                    <NavLink
                      to="/apply"
                      className="block rounded-lg pl-6 pr-3 py-2 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-[#F48E20]"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Apply Now
                    </NavLink>
                    <NavLink
                      to="/applicationStatus"
                      className="block rounded-lg pl-6 pr-3 py-2 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-[#F48E20]"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Check Application Status
                    </NavLink>
                  </div>

                  <NavLink
                    to={isLandingPage ? "/#contact" : "/contact"}
                    className={() => `block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 transition-colors ${activeSection === 'contact' && isLandingPage ? 'bg-orange-50 text-[#F48E20]' : 'text-gray-900 hover:bg-gray-50'}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Contact Us
                  </NavLink>
                </div>

                <div className="py-6">
                  <NavLink
                    to="/bookconsulting"
                    className="block w-full text-center rounded-lg bg-[#F48E20] px-3 py-2.5 text-base font-semibold leading-7 text-white shadow-sm hover:bg-[#d97c1a]"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Book Free Consulting
                  </NavLink>
                </div>
              </div>
            </div>
          </Dialog.Panel>
        </Dialog>
      </header>
    </Fragment>
  );
}
