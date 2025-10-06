import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Wifi, Dumbbell, Car, Package } from "lucide-react";

const amenities = [
  { icon: Wifi, name: "High-Speed WiFi", description: "Complimentary in common areas" },
  { icon: Dumbbell, name: "Fitness Center", description: "Open 24/7 for residents" },
  { icon: Car, name: "Parking", description: "Underground parking available" },
  { icon: Package, name: "Package Room", description: "Secure delivery storage" }
];

const BuildingInfoSection = () => {
  return (
    <section className="py-12">
      <div className="flex items-center gap-3 mb-8">
        <Building2 className="h-8 w-8 text-primary" />
        <h2 className="text-3xl font-bold text-foreground">Building Information</h2>
      </div>
      
      <div className="grid gap-6 mb-8">
        <Card className="shadow-[var(--shadow-card)]">
          <CardHeader>
            <CardTitle>Address & Contact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="font-semibold text-foreground">Building Address</p>
              <p className="text-muted-foreground">123 Community Drive, Suite 100</p>
              <p className="text-muted-foreground">Cityville, ST 12345</p>
            </div>
            <div>
              <p className="font-semibold text-foreground">Management Office</p>
              <p className="text-muted-foreground">Phone: (555) 123-4567</p>
              <p className="text-muted-foreground">Email: management@ourbuilding.com</p>
              <p className="text-muted-foreground">Hours: Mon-Fri 9 AM - 5 PM</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <h3 className="text-2xl font-bold text-foreground mb-6">Amenities</h3>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {amenities.map((amenity) => (
          <Card key={amenity.name} className="shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] transition-shadow text-center">
            <CardContent className="pt-6">
              <amenity.icon className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="font-semibold text-foreground mb-2">{amenity.name}</h4>
              <p className="text-sm text-muted-foreground">{amenity.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default BuildingInfoSection;
