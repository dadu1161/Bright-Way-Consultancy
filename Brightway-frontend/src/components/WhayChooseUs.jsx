import honesty from '../assets/honesty.png'
import punctul from '../assets/panctual.png'
import integrit from '../assets/integrity.png'
import accessibility from '../assets/accessibility.png'
import accountability from '../assets/accountability.png'
import acridit from '../assets/acridited.png'
import affordable from '../assets/affordable.png'
import convenence from '../assets/convenience.png'

const values = [
  { icon: honesty, label: 'Honesty', alt: 'honest icon' },
  { icon: accountability, label: 'Accountability', alt: 'accountability icon' },
  { icon: affordable, label: 'Affordable', alt: 'affordable icon' },
  { icon: accessibility, label: 'Accessible', alt: 'accessibility icon' },
  { icon: punctul, label: 'Punctuality', alt: 'punctual icon' },
  { icon: convenence, label: 'Convenience', alt: 'convenience icon' },
  { icon: acridit, label: 'Accredited', alt: 'accredited icon' },
  { icon: integrit, label: 'Integrity', alt: 'integrity icon' },
]

const WhyChooseUs = () => {
  return (
    <div className='grid grid-cols-2 sm:grid-cols-4 gap-6 py-12 px-6 md:px-16 mx-auto max-w-6xl'>
      {values.map(({ icon, label, alt }) => (
        <div
          key={label}
          className='flex flex-col items-center justify-center gap-4 rounded-2xl p-6 bg-white shadow-md border border-blue-50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default group'
        >
          <div className='w-16 h-16 flex items-center justify-center rounded-full bg-[#E4F1FA] group-hover:bg-[#FCB102] transition-colors duration-300'>
            <img src={icon} alt={alt} className='w-9 h-9 object-contain' />
          </div>
          <span className='text-sm font-bold text-[#2C3F63] text-center uppercase tracking-wide'>
            {label}
          </span>
        </div>
      ))}
    </div>
  )
}

export default WhyChooseUs