import { useEffect, useState } from "react";
import Spinner from "../components/Spinner";
import { useParams } from "react-router-dom";
import { apiCall } from "../utils";
import Seo from "../Seo";

export default function ServiceDetail() {
  const [serviceDetail, setServiceDetail] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { id } = useParams();

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError("");
        const res = await apiCall.get(`/services/${id}`);
        if (res.status === 200 || res.status === 201) {
          setServiceDetail(res.data ?? {});
        }
      } catch (err) {
        console.error("Failed to fetch service detail", err);
        setError("Failed to fetch service details. Please try again.");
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
        title="services"
        description="BrightPath Consultancy is a leading education consulting firm that helps students from around the world achieve their academic goals. Since our founding in May 2018, we have been providing expert guidance and support to students remotely."
        type="website"
      />
      <div>
        <div className="px-5 pb-10 pt-36 md:mx-auto md:w-4/5 md:pt-32">
          {error && (
            <div className="mb-6 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}
          {serviceDetail?.photo && (
            <div className="relative mx-auto w-11-12 lg:w-4/5">
              <img
                src={serviceDetail?.photo}
                alt="service"
                width={1000}
                height={500}
                className="object-cover"
              />
            </div>
          )}
          <h1 className="mt-10 font-sans text-2xl font-bold">{serviceDetail.title}</h1>
          <div dangerouslySetInnerHTML={{ __html: serviceDetail.description }} />
        </div>
      </div>
    </>
  );
}
