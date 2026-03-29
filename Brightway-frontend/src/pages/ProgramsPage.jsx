
const Programs = () => {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <div className="mx-auto pt-20 lg:pt-28">
        <div className="text-center py-10 px-4">
          <span className="inline-block bg-[#FCB102]/15 text-[#2C3F63] text-sm font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Academic Programs
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-[#2C3F63] tracking-tight">
            Explore Our Programs
          </h1>
          <p className="mt-3 text-gray-500 text-lg max-w-xl mx-auto">
            Browse available programs and find the right fit for your academic goals.
          </p>
          <div className="mt-3 mx-auto w-16 h-1 rounded-full bg-[#F48E20]" />
        </div>
        <div className="px-4 pb-16">
          <iframe
            src="https://applicant.kurazeduconsultancy.com/programs"
            name="iframe_a"
            width="100%"
            height="800px"
            title="programs"
            className="rounded-2xl border border-gray-200 shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default Programs;