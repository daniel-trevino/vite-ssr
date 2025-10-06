import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "lucide-react";

const events = [
  {
    id: 1,
    title: "Community Coffee Morning",
    date: "December 18, 2025",
    time: "9:00 AM - 11:00 AM",
    location: "Community Room",
    description: "Join your neighbors for coffee and conversation!"
  },
  {
    id: 2,
    title: "Holiday Party",
    date: "December 22, 2025",
    time: "6:00 PM - 9:00 PM",
    location: "Rooftop Terrace",
    description: "Celebrate the season with food, drinks, and good company."
  },
  {
    id: 3,
    title: "New Year's Brunch",
    date: "January 1, 2026",
    time: "11:00 AM - 2:00 PM",
    location: "Community Room",
    description: "Start the new year with a delicious brunch with neighbors."
  }
];

const EventsSection = () => {
  return (
    <section className="py-12">
      <div className="flex items-center gap-3 mb-8">
        <Calendar className="h-8 w-8 text-primary" />
        <h2 className="text-3xl font-bold text-foreground">Upcoming Events</h2>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <Card key={event.id} className="shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] transition-shadow">
            <CardHeader>
              <CardTitle className="text-xl">{event.title}</CardTitle>
              <CardDescription>
                <div className="mt-2 space-y-1">
                  <p className="font-semibold text-foreground">{event.date}</p>
                  <p>{event.time}</p>
                  <p className="text-sm">{event.location}</p>
                </div>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{event.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default EventsSection;
