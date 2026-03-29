import { Link } from 'react-router-dom'
import Background from '../assets/bgall.jpg'
import { useSelector } from "react-redux"

function Packages() {
    const packages = useSelector(state => state.destination.destinations)

    return (
        <div
            className='min-w-screen flex flex-col items-center bg-cover bg-center'
            style={{ backgroundImage: `url(${Background})` }}
        >
            <div className='w-full bg-primary bg-opacity-80 pb-12'>
                <div className='text-center py-12'>
                    <span className="inline-block bg-white/10 text-white/80 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
                        Study Options
                    </span>
                    <h2 className='text-4xl text-white font-extrabold tracking-tight'>Study Abroad Packages</h2>
                    <p className="mt-2 text-white/60 text-sm">Explore your perfect destination</p>
                </div>

                {/* Loading / empty state */}
                {(!packages || packages.length === 0) && (
                    <div className='flex flex-col items-center justify-center py-20 text-white opacity-70 gap-4'>
                        <svg className='w-16 h-16 animate-spin text-[#FCB102]' fill='none' viewBox='0 0 24 24'>
                            <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4' />
                            <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8v8H4z' />
                        </svg>
                        <p className='text-lg font-medium'>Loading packages…</p>
                    </div>
                )}

                {packages && packages.length > 0 && (
                    <div className='grid grid-cols-1 gap-8 px-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-10 xl:px-20 xl:py-8'>
                        {packages.map((destination) => (
                            <div
                                key={destination.id}
                                className='bg-white flex flex-col justify-start items-center shadow-2xl rounded-xl overflow-hidden group hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)] transition-all duration-300'
                            >
                                <div className='w-full overflow-hidden'>
                                    <img
                                        className='rounded-t-xl w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500'
                                        src={destination.photo}
                                        alt={destination.title}
                                    />
                                </div>
                                <div className='flex flex-col flex-1 items-center px-5 pt-4 pb-6 w-full'>
                                    <h5 className='text-lg text-center text-primary font-bold leading-tight mb-2'>
                                        {destination.title}
                                    </h5>
                                    <p className='text-sm text-gray-600 text-center leading-relaxed mb-4 flex-1'>
                                        {destination?.short_desc}
                                    </p>
                                    <Link
                                        to={`/destination/${destination.id}`}
                                        className='mt-auto inline-block px-6 py-2 rounded-lg border-2 border-[#F48E20] text-[#F48E20] font-bold text-sm uppercase hover:bg-[#F48E20] hover:text-white transition-all duration-200'
                                    >
                                        See More
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Packages