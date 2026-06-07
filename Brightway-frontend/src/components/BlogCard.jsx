import { Link } from "react-router-dom";

export default function BlogCard({ blogs }) {
  return (
    <div className="space-y-6">
      {blogs.map((blog) => (
        <article
          key={blog.id}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col md:flex-row"
        >
          {blog.photos?.[0]?.path && (
            <div className="md:w-72 shrink-0">
              <img
                src={blog.photos[0].path}
                alt=""
                className="w-full h-48 md:h-full object-cover"
                loading="lazy"
              />
            </div>
          )}
          <div className="p-6 flex flex-col justify-center">
            <h2 className="text-xl font-bold text-[#2C3F63] mb-2">{blog.title}</h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">{blog.short_desc}</p>
            <Link
              to={`/blog/${blog.id}`}
              className="inline-flex self-start px-5 py-2.5 rounded-xl bg-[#2C3F63] text-white text-sm font-bold hover:bg-[#1a2744] transition-colors"
            >
              Read more →
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
