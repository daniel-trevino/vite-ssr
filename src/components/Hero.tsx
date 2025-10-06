import heroImage from "@/assets/hero-building.jpg";

const Hero = () => {
  return (
    <section className="relative h-[500px] overflow-hidden rounded-2xl shadow-[var(--shadow-elevated)]">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/60" />
      </div>
      
      <div className="relative h-full flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-4">
          Welcome Home
        </h1>
        <p className="text-xl md:text-2xl text-primary-foreground/95 max-w-2xl">
          Your community hub for everything happening at our building
        </p>
      </div>
    </section>
  );
};

export default Hero;
