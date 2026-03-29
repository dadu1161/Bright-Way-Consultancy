const Spinner = () => {
  return (
    <div className="w-full min-h-[40vh] flex items-center justify-center">
      <div className="relative w-14 h-14">
        <div className="absolute inset-0 rounded-full border-4 border-[#E4F1FA]" />
        <div className="absolute inset-0 rounded-full border-4 border-t-[#F48E20] animate-spin" />
      </div>
    </div>
  );
};

export default Spinner;