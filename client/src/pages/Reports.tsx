import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download } from "lucide-react";
import { useState } from "react";

export default function Reports() {
  //todo: remove mock functionality
  const [defaulters] = useState([
    { id: "1", name: "Shruti Patil", rollNo: "ENTC2025001", attendance: 68, course: "Digital Signal Processing" },
    { id: "2", name: "Neha Joshi", rollNo: "ENTC2025045", attendance: 72, course: "Wireless Communication" },
  ]);

  const [students] = useState([
    { id: "1", name: "Priya Kulkarni", rollNo: "ENTC2025015", cgpa: 8.9, semester: 5 },
    { id: "2", name: "Ananya Deshmukh", rollNo: "ENTC2025023", cgpa: 8.5, semester: 5 },
    { id: "3", name: "Riddhi Sharma", rollNo: "ENTC2025031", cgpa: 9.2, semester: 5 },
  ]);

  const [results] = useState([
    { id: "1", exam: "Mid-Semester", date: "March 2025", sgpa: 8.7, status: "Declared" },
    { id: "2", exam: "End-Semester", date: "May 2025", sgpa: 0, status: "Pending" },
  ]);

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-4xl font-bold mb-2" data-testid="text-page-title">Reports</h1>
        <p className="text-muted-foreground">Academic reports and analytics</p>
      </div>

      <Tabs defaultValue="defaulters" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="defaulters" data-testid="tab-defaulters">Defaulters</TabsTrigger>
          <TabsTrigger value="students" data-testid="tab-students">Student List</TabsTrigger>
          <TabsTrigger value="results" data-testid="tab-results">Results</TabsTrigger>
        </TabsList>

        <TabsContent value="defaulters" className="space-y-4 mt-6">
          <div className="flex justify-between items-center mb-4">
            <p className="text-sm text-muted-foreground">{defaulters.length} students with attendance below 75%</p>
            <Button size="sm" variant="outline" data-testid="button-export-defaulters">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
          {defaulters.map((student) => (
            <Card key={student.id} data-testid={`card-defaulter-${student.id}`}>
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold" data-testid={`text-name-${student.id}`}>{student.name}</p>
                  <p className="text-sm text-muted-foreground">{student.rollNo} • {student.course}</p>
                </div>
                <Badge variant="destructive">
                  <span className="font-mono">{student.attendance}%</span>
                </Badge>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="students" className="space-y-4 mt-6">
          <div className="flex justify-between items-center mb-4">
            <p className="text-sm text-muted-foreground">{students.length} students in current semester</p>
            <Button size="sm" variant="outline" data-testid="button-export-students">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
          {students.map((student) => (
            <Card key={student.id} data-testid={`card-student-${student.id}`}>
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold" data-testid={`text-student-name-${student.id}`}>{student.name}</p>
                  <p className="text-sm text-muted-foreground">{student.rollNo} • Semester {student.semester}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">CGPA</p>
                  <p className="font-mono font-semibold text-lg">{student.cgpa}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="results" className="space-y-4 mt-6">
          {results.map((result) => (
            <Card key={result.id} data-testid={`card-result-${result.id}`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold mb-1" data-testid={`text-exam-${result.id}`}>{result.exam}</h3>
                    <p className="text-sm text-muted-foreground">{result.date}</p>
                  </div>
                  <Badge variant={result.status === "Declared" ? "secondary" : "outline"}>
                    {result.status}
                  </Badge>
                </div>
                {result.status === "Declared" && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">SGPA</span>
                    <span className="font-mono font-semibold text-xl">{result.sgpa}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
