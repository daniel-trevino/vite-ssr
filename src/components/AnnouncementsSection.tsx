import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bell } from "lucide-react";

const announcements = [
  {
    id: 1,
    title: "Elevator Maintenance Scheduled",
    date: "Dec 15, 2025",
    priority: "high",
    content: "The main elevator will be under maintenance from 9 AM to 3 PM. Please plan accordingly."
  },
  {
    id: 2,
    title: "Holiday Decorating Contest",
    date: "Dec 20, 2025",
    priority: "normal",
    content: "Show your holiday spirit! Submit photos of your decorated apartment by December 20th."
  },
  {
    id: 3,
    title: "Recycling Reminder",
    date: "Ongoing",
    priority: "normal",
    content: "Please separate recyclables and place them in the designated blue bins on each floor."
  }
];

const AnnouncementsSection = () => {
  return (
    <section className="py-12">
      <div className="flex items-center gap-3 mb-8">
        <Bell className="h-8 w-8 text-primary" />
        <h2 className="text-3xl font-bold text-foreground">Important Announcements</h2>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {announcements.map((announcement) => (
          <Card key={announcement.id} className="shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start mb-2">
                <CardTitle className="text-xl">{announcement.title}</CardTitle>
                {announcement.priority === "high" && (
                  <Badge variant="destructive">Urgent</Badge>
                )}
              </div>
              <CardDescription>{announcement.date}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{announcement.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default AnnouncementsSection;
