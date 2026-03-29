import { useEffect, useState } from "react";
import BlogCard from "../components/BlogCard";
import { apiCall } from "../utils";
import Spinner from "../components/Spinner";
import Seo from "../Seo";

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchBlogs() {
      try {
        setLoading(true);
        setError("");
        const res = await apiCall.get(`/news`);
        if (res.status === 200 || res.status === 201) {
          setBlogs(res.data ?? []);
        }
      } catch (err) {
        console.error("Failed to fetch blogs", err);
        setError("Failed to fetch blogs. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchBlogs();
  }, []);

  if (loading) {
    return <Spinner />;
  }

  return (
    <>
      <Seo
        title="news"
        description="BrightPath Consultancy is a leading education consulting firm that helps students from around the world achieve their academic goals. Since our founding in May 2018, we have been providing expert guidance and support to students remotely."
        type="website"
      />
      <div className="bg-light py-32">
        <div className="px-6 lg:px-8">
          {error && (
            <div className="mb-8 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}
          {!error && blogs?.length > 0 && <BlogCard blogs={blogs} />}
          {!error && blogs?.length === 0 && (
            <div className="rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-600">
              No blog posts found.
            </div>
          )}
        </div>
      </div>
    </>
  );
}
