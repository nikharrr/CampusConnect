import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, MapPin, Calendar, GraduationCap } from "lucide-react";
import { useState } from "react";

export default function StudentInfo() {
  //todo: remove mock functionality
  const [student] = useState({
    name: "Alex Thompson",
    rollNo: "CS2025042",
    email: "alex.thompson@student.university.edu",
    phone: "+1 (555) 987-6543",
    address: "123 University Avenue, Campus Residency, Building A-204",
    dob: "August 15, 2003",
    semester: 5,
    program: "Bachelor of Technology",
    branch: "Computer Science Engineering",
    cgpa: 8.7,
    enrollmentYear: 2023,
  });

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-4xl font-bold mb-2" data-testid="text-page-title">Student Information</h1>
        <p className="text-muted-foreground">Your personal and academic details</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <Avatar className="w-24 h-24 mb-4">
              <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                {student.name.split(" ").map(n => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <h2 className="text-2xl font-bold mb-1" data-testid="text-student-name">{student.name}</h2>
            <Badge variant="secondary" className="mb-4" data-testid="badge-roll-no">{student.rollNo}</Badge>
            <div className="w-full space-y-2">
              <div className="flex items-center justify-center gap-2 text-sm">
                <GraduationCap className="w-4 h-4 text-muted-foreground" />
                <span>Semester {student.semester}</span>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">CGPA</p>
                <p className="text-3xl font-mono font-bold" data-testid="text-cgpa">{student.cgpa}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium" data-testid="text-email">{student.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium" data-testid="text-phone">{student.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Address</p>
                  <p className="font-medium" data-testid="text-address">{student.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Date of Birth</p>
                  <p className="font-medium" data-testid="text-dob">{student.dob}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Academic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Program</p>
                  <p className="font-medium" data-testid="text-program">{student.program}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Branch</p>
                  <p className="font-medium" data-testid="text-branch">{student.branch}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Current Semester</p>
                  <p className="font-medium" data-testid="text-semester">{student.semester}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Enrollment Year</p>
                  <p className="font-medium" data-testid="text-enrollment-year">{student.enrollmentYear}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
