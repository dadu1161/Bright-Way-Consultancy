
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Section from "./Section";
import { useEffect, useState } from "react";
import { apiCall } from "../utils";
import Spinner from "./Spinner";


const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 4,
    slidesToSlide: 1, // optional, default to 1.
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2,
    slidesToSlide: 1, // optional, default to 1.
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 2,
    slidesToSlide: 1, // optional, default to 1.
  },
};



export default function OurTeams() {
  const [teams, setTeams] = useState([])
    const [loading,setLoading] = useState(false)
    const [error, setError] = useState("")
    useEffect(() => {
        const fetchTeams = async () => {
          try {
            setLoading(true)
            setError("")
            const res = await apiCall.get(`/get_teams`);
            if (res.status === 200) {
              setTeams(res.data)
             }
          }
          catch (error) {
            console.error("Failed to fetch teams", error)
            setError("Failed to load team members.")
          }
          finally {
            setLoading(false)
          }
        };
        fetchTeams()
    }, [])
  if (loading) {
      return <Spinner />
    }
  if (error) {
    return (
      <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
        {error}
      </div>
    );
  }
  return (
    <Carousel
      swipeable={true}
      draggable={false}
      showDots={false}
      responsive={responsive}
      ssr={true} // means to render carousel on server-side.
      infinite={true}
      autoPlay={true}
      autoPlaySpeed={2000}
      keyBoardControl={true}
      customTransition="all 300ms"
      transitionDuration={300}
      containerClass="carousel-container"
      removeArrowOnDeviceType={["desktop", "tablet", "mobile"]}
      dotListClass="custom-dot-list-style"
      itemClass="carousel-item-padding-40-px"
    >
      {teams?.length > 0 && (
        teams.map((team) => (
          <Section key={team.id}>
            <div className="w-11/12 mx-auto block rounded-lg bg-white">
              <div className="max-w-full overflow-hidden mb-10">
                <div className="m-0 rounded-lg relative">
                  <img
                    src={team.photo}
                    alt="profile-picture"
                    className="border-none rounded-t-lg"
                  />
                </div>
                <div>
                  <h6 className="mb-2 text-xl m-5 text-center font-mono font-bold leading-tight">
                    {team.f_name+" "+team.m_name}
                  </h6>
                  <div  className="text-md text-center font-mono my-3 px-2 pb-3">
                    {team.profession}
                  </div>
                </div>
              </div>
            </div>
          </Section>
        ))
      ) }
    </Carousel>
  );
}
