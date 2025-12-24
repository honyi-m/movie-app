const HeroSection = ({ backgroundUrl, children }) => (
  <div
    className="absolute inset-0 h-[85vh] bg-cover bg-center"
    style={{ backgroundImage: `url(${backgroundUrl})` }}
  >
    <div className="absolute inset-0 bg-gradient-to-b from-[#070D23]/60 via-[#070D23]/80 to-[#070D23]/100" />
    {children}
  </div>
);

export default HeroSection;
