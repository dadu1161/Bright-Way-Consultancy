import { useEffect, useState } from "react";
import Spinner from "../components/Spinner";
import { useParams } from "react-router-dom";
import { apiCall } from "../utils";
import Seo from "../Seo";

export default function BlogDetail() {
  const [blogDetail, setBlogDetail] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { id } = useParams();

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError("");
        const res = await apiCall.get(`/news/${id}`);
        if (res.status === 200 || res.status === 201) {
          setBlogDetail(res.data ?? {});
        }
      } catch (err) {
        console.error("Failed to fetch blog detail", err);
        setError("Failed to fetch blog details. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [id]);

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
      <div className="p-5 pt-32 md:mx-auto md:w-4/5">
        {error && (
          <div className="mb-6 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}
        {blogDetail?.photos?.length > 0 && (
          <div className="relative mx-auto w-11-12 lg:w-4/5">
            <img
              src={blogDetail?.photos[0]?.path}
              alt="blog"
              width={1000}
              height={500}
              className="object-cover"
            />
          </div>
        )}
        <div className="mx-auto w-11-12 p-4 lg:w-4/5">
          Posted on {blogDetail.created_at?.slice(0, 10)}
        </div>
        <h1 className="mt-10 font-sans text-2xl font-bold">
          {blogDetail.title} ({blogDetail.created_at?.slice(0, 10)})
        </h1>
        <div dangerouslySetInnerHTML={{ __html: blogDetail.description }} />
      </div>
    </>
  );
}
