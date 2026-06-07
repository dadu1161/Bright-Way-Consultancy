import { useEffect, useState } from "react";
import { apiCall, FALLBACK_TEAMS } from "../utils";

export default function HomeTeams() {
  const [teams, setTeams] = useState(FALLBACK_TEAMS);

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const res = await apiCall.get("/get_teams");
        if (res.status === 200 && res.data?.length) setTeams(res.data);
      } catch {
        setTeams(FALLBACK_TEAMS);
      }
    };
    fetchTeams();
  }, []);

  return (
    <div className="w-full bg-gradient-to-br from-[#1a2744] via-[#2C3F63] to-[#1e3a5f]">
      <div className="w-full pb-16 pt-10 px-6">
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <span className="inline-block bg-white/10 text-white/80 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Our People
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Meet Our Team
          </h2>
          <p className="mt-2 text-white/60 text-sm">
            Experienced professionals dedicated to guiding your academic journey.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {teams.map((team) => (
            <div
              key={team.id}
              className="group bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/15 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="overflow-hidden aspect-square">
                <img
                  src={team.photo}
                  alt={`${team.f_name} ${team.m_name}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-3 sm:p-4 text-center">
                <h3 className="text-white font-bold text-sm">
                  {team.f_name} {team.m_name}
                </h3>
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
