import { Fragment, useState, useEffect, useCallback } from "react";
import { Dialog, Popover, Transition } from "@headlessui/react";
import { HiChevronDown } from "@react-icons/all-files/hi/HiChevronDown";
import { FcMenu } from "@react-icons/all-files/fc/FcMenu";
import { FaTimes } from "@react-icons/all-files/fa/FaTimes";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { apiCall, mapDestinations } from "../utils";
import logo from "../assets/brightway_consultancy.svg";
import { actions } from "../store";
import { useDispatch } from "react-redux";

const SECTION_IDS = ["home", "about", "services", "contact"];

/**
 * ScrollSpy using IntersectionObserver.
 * Only active on the landing page (ids=[]).
 * Zero scroll-event overhead — the browser calls us only when a section
 * enters/leaves the viewport.
 */
const useScrollSpy = (ids) => {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    if (ids.length === 0) {
      setActiveId("");
      return;
    }

    // Map: sectionId → currently visible?
    const visible = {};

    const pick = () => {
      // Return the first id in document order that is visible
      const found = ids.find((id) => visible[id]) ?? "";
      setActiveId(found);
    };

    const observers = ids.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          visible[id] = entry.isIntersecting;
          pick();
        },
        /**
         * rootMargin: "-80px 0px -45% 0px"
         *   top   : -80px  → skip the fixed header height
         *   bottom: -45%   → section is "active" while its top
         *                    is in the upper 55% of the viewport
         */
        { rootMargin: "-80px 0px -45% 0px", threshold: 0 }
      );

      observer.observe(el);
      return observer;
    });

    return () => observers.forEach((o) => o?.disconnect());
  }, [ids]);

  return activeId;
};

export default function TheHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  useEffect(() => {
    const handleAuthChange = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
    };
    window.addEventListener("auth-change", handleAuthChange);
    return () => window.removeEventListener("auth-change", handleAuthChange);
  }, []);

  const isLandingPage = location.pathname === "/";

  // Only run the spy on the landing page — zero cost elsewhere
  const activeSection = useScrollSpy(isLandingPage ? SECTION_IDS : []);

  // Single passive scroll listener — only for glassmorphism, nothing else
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fetch destinations once
  useEffect(() => {
    const load = async () => {
      try {
        const res = await apiCall.get("/destinations");
        if (res.status === 200 || res.status === 201) {
          dispatch(actions.destinationAction.setDestinations(mapDestinations(res.data)));
        } else {
          dispatch(actions.destinationAction.setDestinations(mapDestinations([])));
        }
      } catch (err) {
        console.error("Failed to fetch destinations", err);
        dispatch(actions.destinationAction.setDestinations(mapDestinations([])));
      }
    };
    load();
  }, [dispatch]);

  /**
   * Navigate to a section by id.
   * - If we're already on the landing page → scroll directly (always works,
   *   even if the user clicks the same link twice).
   * - If on another page → navigate to /#sectionId and let LandingPage
   *   handle the scroll after mount.
   */
  const goToSection = useCallback(
    (sectionId, closeMobile = false) => {
      if (closeMobile) setMobileMenuOpen(false);

      if (isLandingPage) {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate(`/#${sectionId}`);
      }
    },
    [isLandingPage, navigate]
  );

  /* ── Shared style helpers ── */
  const headerCls = `fixed top-0 w-full z-50 transition-all duration-300 ${
    scrolled
      ? "bg-white/80 backdrop-blur-md shadow-md py-1"
      : "bg-white/95 py-2"
  }`;

  // Returns true when this section should show as active
  const isSectionActive = (id) => isLandingPage && activeSection === id;

  // Base class for desktop section buttons/links
  const sectionCls = (active) =>
    `relative text-lg font-semibold transition-colors duration-300 ${
      active ? "text-[#F48E20]" : "text-gray-700 hover:text-[#F48E20]"
    }`;

  // Orange underline indicator
  const Underline = ({ show }) =>
    show ? (
      <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#F48E20] rounded-full" />
    ) : null;

  // Mobile item class
  const mobileCls = (active) =>
    `block w-full text-left rounded-lg px-3 py-2.5 text-base font-semibold leading-7 transition-colors ${
      active
        ? "bg-orange-50 text-[#F48E20]"
        : "text-gray-900 hover:bg-gray-50"
    }`;

  return (
    <Fragment>
      <header className={headerCls}>
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8"
          aria-label="Global"
        >
          {/* ── Logo ── */}
          <div className="flex lg:flex-1">
            <NavLink to="/" className="-m-1.5 p-1.5">
              <span className="sr-only">Brightway Consultancy</span>
              <img
                className={`transition-all duration-300 ${
                  scrolled ? "h-14" : "h-16"
                } w-auto`}
                src={logo}
                alt="Brightway Logo"
              />
            </NavLink>
          </div>

          {/* ── Mobile toggle ── */}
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

          {/* ── Desktop nav ── */}
          <Popover.Group className="hidden lg:flex lg:gap-x-8 items-center">

            {/* Home — button so repeated clicks always work */}
            <button
              onClick={() => goToSection("home")}
              className={sectionCls(isSectionActive("home"))}
            >
              Home
              <Underline show={isSectionActive("home")} />
            </button>

            {/* About */}
            <button
              onClick={() => goToSection("about")}
              className={sectionCls(isSectionActive("about"))}
            >
              About
              <Underline show={isSectionActive("about")} />
            </button>

            {/* Services dropdown */}
            <Popover className="relative">
              {({ open, close }) => {
                const servicesActive =
                  location.pathname.startsWith("/services") ||
                  location.pathname.startsWith("/programs") ||
                  isSectionActive("services");
                return (
                  <>
                    <Popover.Button
                      className={`flex items-center gap-x-1 outline-none text-lg font-semibold transition-colors duration-300 ${
                        open || servicesActive
                          ? "text-[#F48E20]"
                          : "text-gray-700 hover:text-[#F48E20]"
                      }`}
                    >
                      Services
                      <HiChevronDown
                        className={`h-5 w-5 flex-none transition-transform duration-200 ${
                          open ? "rotate-180 text-[#F48E20]" : "text-gray-400"
                        }`}
                        aria-hidden="true"
                      />
                      <Underline show={servicesActive} />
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
                      <Popover.Panel className="absolute -left-8 top-full z-10 mt-3 w-56 rounded-2xl bg-white shadow-xl ring-1 ring-gray-900/5">
                        <div className="p-2">
                          {/* Our Services — scroll to section */}
                          <button
                            onClick={() => {
                              close();
                              goToSection("services");
                            }}
                            className="block w-full text-left rounded-xl p-3 text-sm font-semibold leading-6 text-gray-900 hover:bg-orange-50 hover:text-[#F48E20] transition-colors"
                          >
                            Our Services
                          </button>
                          {/* Programs — real route */}
                          <NavLink
                            to="/programs"
                            onClick={close}
                            className="block rounded-xl p-3 text-sm font-semibold leading-6 text-gray-900 hover:bg-orange-50 hover:text-[#F48E20] transition-colors"
                          >
                            Programs
                          </NavLink>
                        </div>
                      </Popover.Panel>
                    </Transition>
                  </>
                );
              }}
            </Popover>

            {/* Blog — real route */}
            <NavLink
              to="/blog"
              className={({ isActive }) => sectionCls(isActive)}
            >
              {({ isActive }) => (
                <>
                  Blog
                  <Underline show={isActive} />
                </>
              )}
            </NavLink>

            {/* Contact */}
            <button
              onClick={() => goToSection("contact")}
              className={sectionCls(isSectionActive("contact"))}
            >
              Contact Us
              <Underline show={isSectionActive("contact")} />
            </button>
          </Popover.Group>

          {/* ── Desktop CTAs ── */}
          <div className="hidden lg:flex items-center gap-3 pl-8 ml-6 border-l border-gray-200">
            <NavLink
              to="/bookconsulting"
              className="rounded-full border-2 border-[#2C3F63]/20 px-4 py-2 text-sm font-bold text-[#2C3F63] hover:bg-[#2C3F63] hover:text-white transition-all whitespace-nowrap"
            >
              Book Consulting
            </NavLink>
            <NavLink
              to="/apply"
              className="rounded-full bg-gradient-to-r from-[#F48E20] to-[#f5a142] px-6 py-2.5 text-sm font-extrabold text-white shadow-lg transition-all hover:scale-105 hover:shadow-orange-400/40 whitespace-nowrap"
            >
              ✦ Apply Now
            </NavLink>
            {isLoggedIn ? (
              <>
                <NavLink
                  to="/dashboard"
                  className="rounded-full bg-[#2C3F63] px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-[#1a2744] whitespace-nowrap"
                >
                  Dashboard
                </NavLink>
                <button
                  onClick={() => {
                    localStorage.removeItem("token");
                    localStorage.removeItem("userEmail");
                    window.dispatchEvent(new Event("auth-change"));
                    navigate("/");
                  }}
                  className="rounded-full border-2 border-red-200 px-5 py-2.5 text-sm font-bold text-red-500 transition-all hover:bg-red-50 whitespace-nowrap"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className="rounded-full border-2 border-[#2C3F63] px-5 py-2.5 text-sm font-bold text-[#2C3F63] transition-all hover:bg-[#2C3F63] hover:text-white whitespace-nowrap"
                >
                  Sign In
                </NavLink>
                <NavLink
                  to="/register"
                  className="rounded-full bg-[#2C3F63] px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-[#1a2744] whitespace-nowrap"
                >
                  Register
                </NavLink>
              </>
            )}
          </div>
        </nav>

        {/* ── Mobile drawer ── */}
        <Dialog
          as="div"
          className="lg:hidden"
          open={mobileMenuOpen}
          onClose={setMobileMenuOpen}
        >
          <div className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm" />
          <Dialog.Panel className="fixed inset-y-0 right-0 z-50 w-full max-w-sm overflow-y-auto bg-white px-6 py-6 shadow-2xl sm:ring-1 sm:ring-gray-900/10">
            {/* Drawer header */}
            <div className="flex items-center justify-between">
              <NavLink
                to="/"
                className="-m-1.5 p-1.5"
                onClick={() => setMobileMenuOpen(false)}
              >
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

                  {/* Home */}
                  <button
                    onClick={() => goToSection("home", true)}
                    className={mobileCls(isSectionActive("home"))}
                  >
                    Home
                  </button>

                  {/* About */}
                  <button
                    onClick={() => goToSection("about", true)}
                    className={mobileCls(isSectionActive("about"))}
                  >
                    About
                  </button>

                  {/* Services & Programs */}
                  <div className="pt-2 pb-2">
                    <p className="px-3 text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                      Services &amp; Programs
                    </p>
                    <button
                      onClick={() => goToSection("services", true)}
                      className="block w-full text-left rounded-lg pl-6 pr-3 py-2 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-[#F48E20]"
                    >
                      Our Services
                    </button>
                    <NavLink
                      to="/programs"
                      className="block rounded-lg pl-6 pr-3 py-2 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-[#F48E20]"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Programs
                    </NavLink>
                  </div>

                  {/* Blog */}
                  <NavLink
                    to="/blog"
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 transition-colors ${
                        isActive
                          ? "bg-orange-50 text-[#F48E20]"
                          : "text-gray-900 hover:bg-gray-50"
                      }`
                    }
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Blog
                  </NavLink>

                  {/* Account / Dashboard section */}
                  <div className="pt-2 pb-2">
                    <p className="px-3 text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                      Account &amp; Status
                    </p>
                    <NavLink
                      to="/apply"
                      className="block rounded-lg pl-6 pr-3 py-2 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-[#F48E20]"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Apply Now
                    </NavLink>
                    {isLoggedIn ? (
                      <>
                        <NavLink
                          to="/dashboard"
                          className="block rounded-lg pl-6 pr-3 py-2 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-[#F48E20]"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          My Dashboard
                        </NavLink>
                        <button
                          onClick={() => {
                            localStorage.removeItem("token");
                            localStorage.removeItem("userEmail");
                            window.dispatchEvent(new Event("auth-change"));
                            setMobileMenuOpen(false);
                            navigate("/");
                          }}
                          className="block w-full text-left rounded-lg pl-6 pr-3 py-2 text-sm font-medium text-red-500 hover:bg-red-50"
                        >
                          Sign Out
                        </button>
                      </>
                    ) : (
                      <>
                        <NavLink
                          to="/login"
                          className="block rounded-lg pl-6 pr-3 py-2 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-[#F48E20]"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          Sign In
                        </NavLink>
                        <NavLink
                          to="/register"
                          className="block rounded-lg pl-6 pr-3 py-2 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-[#F48E20]"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          Register
                        </NavLink>
                      </>
                    )}
                  </div>

                  {/* Contact */}
                  <button
                    onClick={() => goToSection("contact", true)}
                    className={mobileCls(isSectionActive("contact"))}
                  >
                    Contact Us
                  </button>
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
