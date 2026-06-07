import { useEffect, useState } from "react";
import BlogCard from "../components/BlogCard";
import { apiCall, mapBlogs } from "../utils";
import Spinner from "../components/Spinner";
import Seo from "../Seo";

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBlogs() {
      try {
        setLoading(true);
        const res = await apiCall.get("/blogs");
        if (res.status === 200 || res.status === 201) {
          setBlogs(mapBlogs(res.data));
        } else {
          setBlogs(mapBlogs([]));
        }
      } catch {
        setBlogs(mapBlogs([]));
      } finally {
        setLoading(false);
      }
    }
    fetchBlogs();
  }, []);

  if (loading) return <Spinner />;

  return (
    <>
      <Seo
        title="Blog & News | Brightway Consultancy"
        description="Study abroad tips, scholarship guides, and admissions news from Brightway Consultancy."
        type="website"
      />
      <div className="bg-[#F8FAFC] min-h-screen pt-28 pb-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="inline-block bg-[#F48E20]/15 text-[#F48E20] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Insights
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#2C3F63]">Blog & News</h1>
            <p className="text-gray-500 mt-2 text-sm">Tips and updates for your study abroad journey</p>
          </div>
          {blogs.length > 0 ? (
            <BlogCard blogs={blogs} />
          ) : (
            <div className="rounded-2xl border border-gray-100 bg-white p-12 text-center text-gray-500">
              No posts yet. Check back soon.
            </div>
          )}
        </div>
      </div>
    </>
  );
}
