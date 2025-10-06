import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, Phone } from "lucide-react";

const contacts = [
  { name: "Emergency Services", number: "911", type: "Police, Fire, Medical" },
  { name: "Building Security", number: "(555) 123-4567", type: "24/7 On-site" },
  { name: "Maintenance Emergency", number: "(555) 123-4568", type: "After-hours" },
  { name: "Non-Emergency Police", number: "(555) 555-5555", type: "Local precinct" }
];

const EmergencyContactsSection = () => {
  return (
    <section className="py-12">
      <div className="flex items-center gap-3 mb-8">
        <AlertCircle className="h-8 w-8 text-destructive" />
        <h2 className="text-3xl font-bold text-foreground">Emergency Contacts</h2>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2">
        {contacts.map((contact) => (
          <Card key={contact.name} className="shadow-[var(--shadow-card)] border-l-4 border-l-destructive">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Phone className="h-5 w-5" />
                {contact.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground mb-1">{contact.number}</p>
              <p className="text-sm text-muted-foreground">{contact.type}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default EmergencyContactsSection;
