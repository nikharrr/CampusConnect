import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { BookOpen } from "lucide-react";
import { useState } from "react";

interface Course {
  id: string;
  code: string;
  name: string;
  instructor: string;
  attendance: number;
  assignmentsDue: number;
  color: string;
}

export default function Courses() {
  //todo: remove mock functionality
  const [courses] = useState<Course[]>([
    {
      id: "1",
      code: "ENTC501",
      name: "Digital Signal Processing",
      instructor: "Dr. Priya Sharma",
      attendance: 85,
      assignmentsDue: 2,
      color: "from-blue-500 to-blue-600",
    },
    {
      id: "2",
      code: "ENTC502",
      name: "Wireless Communication",
      instructor: "Dr. Snehal Deshmukh",
      attendance: 92,
      assignmentsDue: 1,
      color: "from-purple-500 to-purple-600",
    },
    {
      id: "3",
      code: "ENTC503",
      name: "Microwave Engineering",
      instructor: "Dr. Anjali Patil",
      attendance: 78,
      assignmentsDue: 0,
      color: "from-teal-500 to-teal-600",
    },
    {
      id: "4",
      code: "ENTC504",
      name: "VLSI Design",
      instructor: "Dr. Kavita Joshi",
      attendance: 88,
      assignmentsDue: 1,
      color: "from-orange-500 to-orange-600",
    },
  ]);

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-4xl font-bold mb-2" data-testid="text-page-title">My Courses</h1>
        <p className="text-muted-foreground">Semester 5 • 4 enrolled courses</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="overflow-hidden" data-testid={`card-course-${course.id}`}>
            <div className={`h-24 bg-gradient-to-r ${course.color} flex items-center justify-center`}>
              <BookOpen className="w-12 h-12 text-white" />
            </div>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <Badge variant="secondary" className="mb-2" data-testid={`badge-code-${course.id}`}>
                    {course.code}
                  </Badge>
                  <h3 className="text-lg font-semibold mb-1" data-testid={`text-course-name-${course.id}`}>
                    {course.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{course.instructor}</p>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <div>
                    <span className="text-muted-foreground">Attendance: </span>
                    <span className={`font-mono font-semibold ${course.attendance >= 75 ? 'text-chart-3' : 'text-destructive'}`}>
                      {course.attendance}%
                    </span>
                  </div>
                  {course.assignmentsDue > 0 && (
                    <Badge variant="destructive" data-testid={`badge-assignments-${course.id}`}>
                      {course.assignmentsDue} due
                    </Badge>
                  )}
                </div>

                <Link href={`/courses/${course.id}`}>
                  <Button className="w-full" data-testid={`button-view-course-${course.id}`}>
                    View Course
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
