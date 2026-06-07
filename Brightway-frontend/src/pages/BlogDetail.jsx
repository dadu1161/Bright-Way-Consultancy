import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Spinner from "../components/Spinner";
import { apiCall, mapBlog, FALLBACK_BLOGS } from "../utils";
import Seo from "../Seo";

export default function BlogDetail() {
  const [blogDetail, setBlogDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const res = await apiCall.get(`/blogs/${id}`);
        if (res.status === 200 || res.status === 201) {
          setBlogDetail(mapBlog(res.data));
        } else {
          setBlogDetail(mapBlog(FALLBACK_BLOGS.find((b) => b.id === id)));
        }
      } catch {
        setBlogDetail(mapBlog(FALLBACK_BLOGS.find((b) => b.id === id)));
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id]);

  if (loading) return <Spinner />;

  if (!blogDetail?.title) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] pt-32 px-6 text-center">
        <p className="text-gray-500 mb-6">Article not found.</p>
        <Link to="/blog" className="text-[#F48E20] font-bold hover:underline">← Back to blog</Link>
      </div>
    );
  }

  const dateStr = blogDetail.created_at?.slice?.(0, 10) || "";

  return (
    <>
      <Seo title={`${blogDetail.title} | Brightway`} description={blogDetail.short_desc} type="article" />
      <article className="bg-[#F8FAFC] min-h-screen pt-28 pb-16">
        <div className="max-w-3xl mx-auto px-6">
          <Link to="/blog" className="text-sm font-bold text-[#F48E20] hover:underline mb-6 inline-block">
            ← All articles
          </Link>
          {blogDetail.photos?.[0]?.path && (
            <img
              src={blogDetail.photos[0].path}
              alt=""
              className="w-full rounded-2xl object-cover max-h-80 mb-8 shadow-lg"
            />
          )}
          {dateStr && <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">{dateStr}</p>}
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#2C3F63] mb-6 leading-tight">{blogDetail.title}</h1>
          <div
            className="prose prose-sm sm:prose-base max-w-none text-gray-600 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: blogDetail.description }}
          />
        </div>
      </article>
    </>
  );
}
