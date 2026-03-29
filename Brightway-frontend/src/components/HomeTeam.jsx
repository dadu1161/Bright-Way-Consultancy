import { useEffect, useState } from 'react';
import { apiCall } from "../utils";
import Background from '../assets/bgall.jpg';
import Spinner from "./Spinner";

export default function HomeTeams() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        setLoading(true);
        const res = await apiCall.get(`/get_teams`);
        if (res.status === 200) setTeams(res.data);
      } catch {
        // silently fail
      } finally {
        setLoading(false);
      }
    };
    fetchTeams();
  }, []);

  if (loading) return <Spinner />;

  return (
    <div
      className="w-full bg-cover bg-center"
      style={{ backgroundImage: `url(${Background})` }}
    >
      <div className="w-full bg-[#2C3F63]/80 pb-16 pt-10">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block bg-white/10 text-white/80 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Our People
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Meet Our Team
          </h2>
          <p className="mt-2 text-white/60 text-sm max-w-md mx-auto">
            Experienced professionals dedicated to guiding your academic journey.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-6 xl:px-20">
          {teams?.map((team) => (
            <div
              key={team.id}
              className="group bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/20 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="overflow-hidden aspect-square">
                <img
                  src={team.photo}
                  alt={`${team.f_name} ${team.m_name}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 text-center">
                <h6 className="text-white font-bold text-sm leading-tight">
                  {team.f_name} {team.m_name}
                </h6>
                <p className="text-[#FCB102] text-xs font-semibold mt-1 uppercase tracking-wide">
                  {team.profession}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}