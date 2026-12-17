const Atmosphere = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="orb absolute -left-40 top-[-12%] h-[34rem] w-[34rem] rounded-full bg-amber/10 blur-3xl" />
      <div className="orb orb-slow absolute -right-40 top-[38%] h-[36rem] w-[36rem] rounded-full bg-mint/10 blur-3xl" />
      <div className="atmosphere-grid absolute inset-0" />
    </div>
  );
};

export default Atmosphere;
