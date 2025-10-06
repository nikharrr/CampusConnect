import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, Search } from "lucide-react";
import { useState } from "react";

interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  department: string;
  email: string;
  phone: string;
  officeHours: string;
}

export default function Faculty() {
  const [searchTerm, setSearchTerm] = useState("");

  //todo: remove mock functionality
  const [faculty] = useState<FacultyMember[]>([
    {
      id: "1",
      name: "Dr. Priya Sharma",
      designation: "Professor",
      department: "Electronics and Telecommunication",
      email: "priya.sharma@cumminscollege.in",
      phone: "+91 98765 43210",
      officeHours: "Mon, Wed 2:00 PM - 4:00 PM",
    },
    {
      id: "2",
      name: "Dr. Snehal Deshmukh",
      designation: "Associate Professor",
      department: "Electronics and Telecommunication",
      email: "snehal.deshmukh@cumminscollege.in",
      phone: "+91 98765 43211",
      officeHours: "Tue, Thu 3:00 PM - 5:00 PM",
    },
    {
      id: "3",
      name: "Dr. Anjali Patil",
      designation: "Assistant Professor",
      department: "Electronics and Telecommunication",
      email: "anjali.patil@cumminscollege.in",
      phone: "+91 98765 43212",
      officeHours: "Wed, Fri 1:00 PM - 3:00 PM",
    },
  ]);

  const filteredFaculty = faculty.filter((member) =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-4xl font-bold mb-2" data-testid="text-page-title">Faculty Contact</h1>
        <p className="text-muted-foreground">Contact information and office hours</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search faculty by name, designation, or department..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
          data-testid="input-search-faculty"
        />
      </div>

      <div className="space-y-4">
        {filteredFaculty.map((member) => (
          <Card key={member.id} data-testid={`card-faculty-${member.id}`}>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold" data-testid={`text-faculty-name-${member.id}`}>
                      {member.name}
                    </h3>
                    <Badge variant="secondary">{member.designation}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{member.department}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <a href={`mailto:${member.email}`} className="text-primary hover:underline" data-testid={`link-email-${member.id}`}>
                        {member.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <span data-testid={`text-phone-${member.id}`}>{member.phone}</span>
                    </div>
                  </div>
                </div>
                
                <div className="md:text-right">
                  <p className="text-sm text-muted-foreground mb-1">Office Hours</p>
                  <p className="text-sm font-medium mb-3" data-testid={`text-office-hours-${member.id}`}>
                    {member.officeHours}
                  </p>
                  <Button size="sm" data-testid={`button-contact-${member.id}`}>
                    Contact
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
