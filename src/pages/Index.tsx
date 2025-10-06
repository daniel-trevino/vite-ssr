import Hero from "@/components/Hero";
import AnnouncementsSection from "@/components/AnnouncementsSection";
import BuildingInfoSection from "@/components/BuildingInfoSection";
import EmergencyContactsSection from "@/components/EmergencyContactsSection";
import EventsSection from "@/components/EventsSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-[var(--gradient-subtle)]">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <Hero />
        <AnnouncementsSection />
        <EventsSection />
        <BuildingInfoSection />
        <EmergencyContactsSection />
        
        <footer className="mt-16 py-8 border-t border-border text-center text-muted-foreground">
          <p>© 2025 Our Building Community. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
