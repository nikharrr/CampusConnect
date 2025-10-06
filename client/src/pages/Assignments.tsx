import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Upload, Calendar, Clock } from "lucide-react";
import { useState } from "react";
import { format, differenceInDays } from "date-fns";

interface Assignment {
  id: string;
  title: string;
  course: string;
  courseCode: string;
  deadline: Date;
  status: "submitted" | "pending" | "overdue";
  marks?: number;
  totalMarks: number;
}

export default function Assignments() {
  //todo: remove mock functionality
  const [assignments] = useState<Assignment[]>([
    {
      id: "1",
      title: "DSP Filter Design Report",
      course: "Digital Signal Processing",
      courseCode: "ENTC501",
      deadline: new Date(2025, 2, 15),
      status: "pending",
      totalMarks: 50,
    },
    {
      id: "2",
      title: "Database Normalization Assignment",
      course: "Database Management Systems",
      courseCode: "ENTC502",
      deadline: new Date(2025, 2, 20),
      status: "pending",
      totalMarks: 40,
    },
    {
      id: "3",
      title: "VLSI Circuit Layout Design",
      course: "VLSI Design",
      courseCode: "ENTC503",
      deadline: new Date(2025, 1, 28),
      status: "submitted",
      marks: 42,
      totalMarks: 50,
    },
    {
      id: "4",
      title: "8051 Microcontroller Project",
      course: "Microcontrollers",
      courseCode: "ENTC504",
      deadline: new Date(2025, 1, 20),
      status: "overdue",
      totalMarks: 30,
    },
  ]);

  const getStatusBadge = (assignment: Assignment) => {
    switch (assignment.status) {
      case "submitted":
        return <Badge variant="secondary" data-testid={`badge-status-${assignment.id}`}>Submitted</Badge>;
      case "overdue":
        return <Badge variant="destructive" data-testid={`badge-status-${assignment.id}`}>Overdue</Badge>;
      case "pending":
        const daysLeft = differenceInDays(assignment.deadline, new Date());
        if (daysLeft <= 2) {
          return <Badge variant="destructive" data-testid={`badge-status-${assignment.id}`}>Due Soon</Badge>;
        }
        return <Badge variant="outline" data-testid={`badge-status-${assignment.id}`}>Pending</Badge>;
    }
  };

  const getDaysRemaining = (deadline: Date) => {
    const days = differenceInDays(deadline, new Date());
    if (days < 0) return `${Math.abs(days)} days overdue`;
    if (days === 0) return "Due today";
    if (days === 1) return "Due tomorrow";
    return `${days} days left`;
  };

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-4xl font-bold mb-2" data-testid="text-page-title">Assignments</h1>
        <p className="text-muted-foreground">Track and submit your assignments</p>
      </div>

      <div className="space-y-4">
        {assignments.map((assignment) => (
          <Card key={assignment.id} data-testid={`card-assignment-${assignment.id}`}>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold" data-testid={`text-assignment-title-${assignment.id}`}>
                          {assignment.title}
                        </h3>
                        {getStatusBadge(assignment)}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {assignment.courseCode} • {assignment.course}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span data-testid={`text-deadline-${assignment.id}`}>
                        {format(assignment.deadline, "MMM dd, yyyy")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className={assignment.status === "overdue" ? "text-destructive" : ""}>
                        {getDaysRemaining(assignment.deadline)}
                      </span>
                    </div>
                  </div>

                  {assignment.status === "submitted" && assignment.marks !== undefined && (
                    <div className="mt-3">
                      <Badge variant="secondary">
                        Score: <span className="font-mono ml-1">{assignment.marks}/{assignment.totalMarks}</span>
                      </Badge>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {assignment.status === "submitted" ? (
                    <Button variant="outline" disabled data-testid={`button-submitted-${assignment.id}`}>
                      Submitted
                    </Button>
                  ) : (
                    <Button data-testid={`button-upload-${assignment.id}`}>
                      <Upload className="w-4 h-4 mr-2" />
                      Upload
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
