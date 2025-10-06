import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useRoute } from "wouter";
import { useState } from "react";
import { FileText, Download, Calendar } from "lucide-react";
import { format } from "date-fns";

export default function CourseDetail() {
  const [, params] = useRoute("/courses/:id");
  const courseId = params?.id;

  //todo: remove mock functionality
  const [course] = useState({
    id: courseId,
    code: "ENTC501",
    name: "Digital Signal Processing",
    instructor: "Dr. Priya Sharma",
    color: "from-blue-500 to-blue-600",
  });

  const [materials] = useState([
    { id: "1", name: "Lecture 1 - Introduction to DSP.pdf", type: "pdf", size: "2.4 MB", date: new Date(2025, 1, 15) },
    { id: "2", name: "Lecture 2 - Z-Transform and DFT.pptx", type: "pptx", size: "1.8 MB", date: new Date(2025, 1, 20) },
    { id: "3", name: "Assignment 1 - Filter Design.docx", type: "docx", size: "156 KB", date: new Date(2025, 1, 25) },
  ]);

  const [attendance] = useState([
    { month: "January", present: 18, total: 20, percentage: 90 },
    { month: "February", present: 16, total: 18, percentage: 89 },
    { month: "March", present: 4, total: 5, percentage: 80 },
  ]);

  const [marks] = useState([
    { id: "1", name: "Assignment 1", marks: 45, total: 50, average: 38 },
    { id: "2", name: "Quiz 1", marks: 18, total: 20, average: 16 },
    { id: "3", name: "Mid-Semester", marks: 68, total: 80, average: 62 },
  ]);

  const [syllabus] = useState([
    { unit: "Unit 1", topic: "Discrete-Time Signals and Systems", topics: ["Signal Classification", "System Properties", "LTI Systems"] },
    { unit: "Unit 2", topic: "Z-Transform and Applications", topics: ["Z-Transform Properties", "Inverse Z-Transform", "Transfer Functions"] },
    { unit: "Unit 3", topic: "Digital Filter Design", topics: ["FIR Filters", "IIR Filters", "Filter Specifications"] },
  ]);

  const getFileIcon = (type: string) => {
    switch (type) {
      case "pdf":
        return "text-destructive";
      case "pptx":
        return "text-chart-4";
      case "docx":
        return "text-primary";
      default:
        return "text-muted-foreground";
    }
  };

  const overallAttendance = attendance.reduce((acc, curr) => acc + curr.percentage, 0) / attendance.length;

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div className={`h-32 bg-gradient-to-r ${course.color} rounded-lg flex items-center justify-center mb-6`}>
        <div className="text-center text-white">
          <Badge className="bg-white/20 text-white mb-2">{course.code}</Badge>
          <h1 className="text-3xl font-bold" data-testid="text-course-name">{course.name}</h1>
          <p className="text-white/90">{course.instructor}</p>
        </div>
      </div>

      <Tabs defaultValue="materials" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="materials" data-testid="tab-materials">Materials</TabsTrigger>
          <TabsTrigger value="attendance" data-testid="tab-attendance">Attendance</TabsTrigger>
          <TabsTrigger value="marks" data-testid="tab-marks">Marks</TabsTrigger>
          <TabsTrigger value="syllabus" data-testid="tab-syllabus">Syllabus</TabsTrigger>
        </TabsList>

        <TabsContent value="materials" className="space-y-4 mt-6">
          {materials.map((material) => (
            <Card key={material.id} data-testid={`card-material-${material.id}`}>
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <FileText className={`w-8 h-8 ${getFileIcon(material.type)}`} />
                  <div>
                    <p className="font-medium" data-testid={`text-material-name-${material.id}`}>{material.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {material.size} • {format(material.date, "MMM dd, yyyy")}
                    </p>
                  </div>
                </div>
                <Button size="sm" variant="outline" data-testid={`button-download-${material.id}`}>
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="attendance" className="space-y-6 mt-6">
          <Card>
            <CardContent className="p-6">
              <div className="text-center mb-6">
                <p className="text-sm text-muted-foreground mb-2">Overall Attendance</p>
                <p className={`text-4xl font-mono font-bold ${overallAttendance >= 75 ? 'text-chart-3' : 'text-destructive'}`} data-testid="text-overall-attendance">
                  {overallAttendance.toFixed(1)}%
                </p>
              </div>
              <div className="space-y-4">
                {attendance.map((record) => (
                  <div key={record.month} className="flex items-center justify-between" data-testid={`row-attendance-${record.month.toLowerCase()}`}>
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-muted-foreground" />
                      <span className="font-medium">{record.month}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-muted-foreground">
                        {record.present}/{record.total} classes
                      </span>
                      <span className={`font-mono font-semibold ${record.percentage >= 75 ? 'text-chart-3' : 'text-destructive'}`}>
                        {record.percentage}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="marks" className="space-y-4 mt-6">
          {marks.map((mark) => (
            <Card key={mark.id} data-testid={`card-mark-${mark.id}`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold" data-testid={`text-mark-name-${mark.id}`}>{mark.name}</h3>
                  <Badge variant="secondary">
                    <span className="font-mono">{mark.marks}/{mark.total}</span>
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Your Score</span>
                    <span className="font-mono font-semibold">{((mark.marks / mark.total) * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className="bg-primary rounded-full h-2 transition-all"
                      style={{ width: `${(mark.marks / mark.total) * 100}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">Class Average: {mark.average}/{mark.total}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="syllabus" className="space-y-4 mt-6">
          {syllabus.map((unit) => (
            <Card key={unit.unit} data-testid={`card-syllabus-${unit.unit.toLowerCase().replace(/\s+/g, '-')}`}>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">{unit.unit}: {unit.topic}</h3>
                <ul className="list-disc list-inside space-y-1">
                  {unit.topics.map((topic, index) => (
                    <li key={index} className="text-sm text-muted-foreground">{topic}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
