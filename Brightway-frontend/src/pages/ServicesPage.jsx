import { useEffect, useState } from "react";
import Section from "../components/Section";
import Spinner from "../components/Spinner";
import { apiCall } from '../utils'
import { Link } from "react-router-dom";
import Seo from "../Seo";

export default function Services({ isSection = false }) {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    async function getData() {
      try {
        setLoading(true)
        setError("")
        const res = await apiCall.get(`/services`)
        if (res.status === 200) {
          setServices(res.data)
        }
      } catch (error) {
        console.error("Failed to fetch services", error)
        setError("We could not load services right now. Please try again shortly.")
      } finally {
        setLoading(false)
      }
    }
    getData()
  }, [])

  if (loading) {
    return <Spinner />
  }

  return (
    <div id="services">
      {!isSection && (
        <Seo
          title="Services"
          description="Services we provide to our clients."
          type="website"
        />
      )}
      <div className={`pb-10 ${isSection ? 'pt-16' : 'pt-28 lg:pt-36'} bg-[#F8FAFC]`}>
        {/* Page Heading */}
        <Section>
          <div className="text-center mb-12">
            <span className="inline-block bg-[#FCB102]/15 text-[#2C3F63] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              What We Offer
            </span>
            <h1 className="text-3xl font-extrabold text-[#2C3F63] sm:text-4xl tracking-tight">
              Services We Provide
            </h1>
            <p className="text-gray-500 mt-2 text-sm max-w-sm mx-auto">
              Expert consultancy tailored to your academic goals
            </p>
            <div className="mt-3 mx-auto w-14 h-1 rounded-full bg-[#F48E20]" />
          </div>
        </Section>

        {/* Service Cards */}
        <div className="lg:w-11/12 lg:mx-auto px-6 lg:px-8">
          {error && (
            <div className="mb-8 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {!error && services?.length === 0 && (
            <div className="mb-8 rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-600">
              No services are available yet.
            </div>
          )}

          <div className="mx-auto grid grid-cols-1 gap-8 lg:mx-0 lg:max-w-none sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {services?.length > 0 && services.map((service) => (
              <Section key={service.id}>
                <div className="group bg-white border border-gray-100 rounded-xl shadow-md overflow-hidden flex flex-col hover:-translate-y-2 hover:shadow-xl transition-all duration-300 min-h-[28rem] max-h-[28rem]">
                  {/* Image */}
                  <div className="overflow-hidden">
                    <img
                      alt={service.title}
                      src={service.icon}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Content */}
                  <div className="px-5 py-4 flex flex-col flex-1">
                    <div className="text-base font-bold text-[#2C3F63] mb-1">
                      {service.title}
                    </div>
                    <p className="line-clamp-3 text-sm leading-6 text-gray-500 flex-1">
                      {service.short_desc}
                    </p>
                    <Link
                      to={`/services/${service.id}`}
                      className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-[#2C3F63] py-2.5 text-sm font-bold uppercase text-white transition-colors duration-200 hover:bg-[#F48E20]"
                    >
                      Learn More →
                    </Link>
                  </div>
                </div>
              </Section>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
