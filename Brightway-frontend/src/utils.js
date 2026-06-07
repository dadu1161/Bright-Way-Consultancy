import axios from 'axios';

export const apiCall = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

apiCall.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const url = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const PLACEHOLDER_IMG = 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80';

export const FALLBACK_DESTINATIONS = [
  { id: 'dest-usa', title: 'USA', photo: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=600&q=80', short_desc: 'World-class universities, OPT work opportunities, and diverse campus life.', description: 'Study in the United States with access to top-ranked universities and post-study work options.', location: 'United States' },
  { id: 'dest-canada', title: 'Canada', photo: 'https://images.unsplash.com/photo-1519832979-6faafbe06ecc?w=600&q=80', short_desc: 'Affordable quality education with PGWP and immigration pathways.', description: 'Canada offers welcoming policies for international students and strong graduate outcomes.', location: 'Canada' },
  { id: 'dest-uk', title: 'UK', photo: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&q=80', short_desc: 'Prestigious degrees, shorter programs, and rich academic heritage.', description: 'The United Kingdom hosts Russell Group universities and one-year master\'s programs.', location: 'United Kingdom' },
  { id: 'dest-germany', title: 'Germany', photo: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=600&q=80', short_desc: 'Tuition-free public universities and strong engineering programs.', description: 'Germany combines low tuition costs with excellent research and industry links.', location: 'Germany' },
  { id: 'dest-australia', title: 'Australia', photo: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=600&q=80', short_desc: 'High living standards, post-study visas, and English-medium education.', description: 'Australia is a top destination for business, IT, and health sciences.', location: 'Australia' },
];

export const FALLBACK_TESTIMONIALS = [
  { full_name: 'Sara M.', profession: 'MS Data Science — Germany', photo: 'https://i.pravatar.cc/150?img=5', message: 'Brightway guided me from program shortlisting to visa approval. I received my TU Munich offer within three months!' },
  { full_name: 'Daniel T.', profession: 'MBA — Canada', photo: 'https://i.pravatar.cc/150?img=12', message: 'The team helped me craft a strong SOP and prepare for my visa interview. Highly professional and responsive.' },
  { full_name: 'Hanna K.', profession: 'BSc Engineering — UK', photo: 'https://i.pravatar.cc/150?img=9', message: 'From IELTS prep advice to scholarship applications, Brightway supported every step of my journey abroad.' },
  { full_name: 'Michael A.', profession: 'PhD — USA', photo: 'https://i.pravatar.cc/150?img=15', message: 'Their document review and university matching tools saved me weeks of research. I got into my dream program.' },
];

export const FALLBACK_TEAMS = [
  { id: 1, f_name: 'Eden', m_name: 'Bekele', profession: 'Lead Counselor', photo: 'https://i.pravatar.cc/300?img=32' },
  { id: 2, f_name: 'Samuel', m_name: 'Tadesse', profession: 'Visa Specialist', photo: 'https://i.pravatar.cc/300?img=33' },
  { id: 3, f_name: 'Meron', m_name: 'Haile', profession: 'Scholarship Advisor', photo: 'https://i.pravatar.cc/300?img=45' },
  { id: 4, f_name: 'James', m_name: 'Wilson', profession: 'US Admissions', photo: 'https://i.pravatar.cc/300?img=52' },
];

export const FALLBACK_BLOGS = [
  { id: 'blog-1', title: 'How to Choose the Right Study Abroad Destination', short_desc: 'Compare tuition, visa rules, and career outcomes before you apply.', description: '<p>Choosing where to study is one of the biggest decisions in your academic journey. Consider language requirements, cost of living, post-study work permits, and program rankings.</p><p>Brightway counselors help you weigh USA, Canada, UK, Germany, and Australia based on your profile and goals.</p>', created_at: new Date().toISOString(), photos: [{ path: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80' }] },
  { id: 'blog-2', title: 'Scholarship Tips for International Students', short_desc: 'Maximize funding with early applications and strong motivation letters.', description: '<p>Start researching scholarships 12–18 months before your intake. Tailor each essay to the funder\'s mission and highlight leadership, academics, and community impact.</p>', created_at: new Date().toISOString(), photos: [{ path: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80' }] },
];

export function mapDestination(d) {
  if (!d) return null;
  const id = String(d._id || d.id || '');
  const title = d.name || d.title || 'Destination';
  const description = d.description || '';
  const location = d.location || title;
  return {
    id,
    title,
    photo: d.imageUrl || d.photo || PLACEHOLDER_IMG,
    short_desc: d.short_desc || (description.length > 140 ? `${description.slice(0, 140)}…` : description) || `Study opportunities in ${title}.`,
    about: d.about || `<p>${description || `Explore academic pathways in ${title}.`}</p><p><strong>Location:</strong> ${location}</p>`,
    requirement: d.requirement || `<p>Typical requirements: academic transcripts, English test scores (IELTS/TOEFL), valid passport, statement of purpose, and proof of financial support. Contact Brightway for a ${title}-specific checklist.</p>`,
    description: description || d.about || '',
    location,
  };
}

export function mapDestinations(list) {
  const mapped = (list || []).map(mapDestination).filter(Boolean);
  return mapped.length > 0 ? mapped : FALLBACK_DESTINATIONS;
}

export function mapBlog(b) {
  if (!b) return null;
  const id = String(b._id || b.id || '');
  const content = b.content || b.description || '';
  const created = b.createdAt || b.created_at || new Date().toISOString();
  return {
    id,
    title: b.title || 'Blog Post',
    short_desc: b.short_desc || (content.length > 200 ? `${content.replace(/<[^>]+>/g, '').slice(0, 200)}…` : content.replace(/<[^>]+>/g, '')),
    description: content,
    created_at: created,
    photos: b.photos?.length ? b.photos : [{ path: b.imageUrl || PLACEHOLDER_IMG }],
  };
}

export function mapBlogs(list) {
  const mapped = (list || []).map(mapBlog).filter(Boolean);
  return mapped.length > 0 ? mapped : FALLBACK_BLOGS;
}

export function isLoggedIn() {
  return !!localStorage.getItem('token');
}
