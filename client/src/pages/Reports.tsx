import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, GraduationCap } from "lucide-react";
import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface SemesterMarks {
  semester: number;
  subjects: {
    code: string;
    name: string;
    credits: number;
    grade: string;
    gradePoint: number;
  }[];
  sgpa: number;
}

export default function Reports() {
  //todo: remove mock functionality
  const [defaulters] = useState([
    { id: "1", name: "Shruti Patil", rollNo: "ENTC2025001", attendance: 68, course: "Digital Signal Processing" },
    { id: "2", name: "Neha Joshi", rollNo: "ENTC2025045", attendance: 72, course: "Database Management Systems" },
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

  const [semesterMarks] = useState<SemesterMarks[]>([
    {
      semester: 1,
      sgpa: 8.5,
      subjects: [
        { code: "ENTC101", name: "Engineering Mathematics I", credits: 4, grade: "A", gradePoint: 9 },
        { code: "ENTC102", name: "Engineering Physics", credits: 4, grade: "A", gradePoint: 9 },
        { code: "ENTC103", name: "Engineering Chemistry", credits: 3, grade: "B+", gradePoint: 8 },
        { code: "ENTC104", name: "Basic Electrical Engineering", credits: 3, grade: "A", gradePoint: 9 },
        { code: "ENTC105", name: "Programming in C", credits: 3, grade: "A", gradePoint: 9 },
      ],
    },
    {
      semester: 2,
      sgpa: 8.7,
      subjects: [
        { code: "ENTC201", name: "Engineering Mathematics II", credits: 4, grade: "A", gradePoint: 9 },
        { code: "ENTC202", name: "Engineering Graphics", credits: 3, grade: "A+", gradePoint: 10 },
        { code: "ENTC203", name: "Data Structures", credits: 4, grade: "A", gradePoint: 9 },
        { code: "ENTC204", name: "Electronic Devices", credits: 3, grade: "B+", gradePoint: 8 },
        { code: "ENTC205", name: "Digital Electronics", credits: 3, grade: "A", gradePoint: 9 },
      ],
    },
    {
      semester: 3,
      sgpa: 8.9,
      subjects: [
        { code: "ENTC301", name: "Engineering Mathematics III", credits: 4, grade: "A+", gradePoint: 10 },
        { code: "ENTC302", name: "Network Theory", credits: 4, grade: "A", gradePoint: 9 },
        { code: "ENTC303", name: "Signals and Systems", credits: 4, grade: "A", gradePoint: 9 },
        { code: "ENTC304", name: "Electronic Circuits", credits: 3, grade: "A", gradePoint: 9 },
        { code: "ENTC305", name: "Microprocessor", credits: 3, grade: "B+", gradePoint: 8 },
      ],
    },
    {
      semester: 4,
      sgpa: 8.6,
      subjects: [
        { code: "ENTC401", name: "Engineering Mathematics IV", credits: 4, grade: "A", gradePoint: 9 },
        { code: "ENTC402", name: "Communication Systems", credits: 4, grade: "A", gradePoint: 9 },
        { code: "ENTC403", name: "Control Systems", credits: 4, grade: "B+", gradePoint: 8 },
        { code: "ENTC404", name: "Electromagnetic Theory", credits: 3, grade: "A", gradePoint: 9 },
        { code: "ENTC405", name: "Antenna & Wave Propagation", credits: 3, grade: "A", gradePoint: 9 },
      ],
    },
  ]);

  const calculateCGPA = () => {
    const totalSGPA = semesterMarks.reduce((sum, sem) => sum + sem.sgpa, 0);
    return (totalSGPA / semesterMarks.length).toFixed(2);
  };

  const getGradeColor = (grade: string) => {
    if (grade === "A+" || grade === "O") return "text-green-600 dark:text-green-400";
    if (grade === "A") return "text-blue-600 dark:text-blue-400";
    if (grade === "B+") return "text-yellow-600 dark:text-yellow-400";
    if (grade === "B") return "text-orange-600 dark:text-orange-400";
    return "text-red-600 dark:text-red-400";
  };

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-4xl font-bold mb-2" data-testid="text-page-title">Reports</h1>
        <p className="text-muted-foreground">Academic reports and analytics</p>
      </div>

      <Tabs defaultValue="marks" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="marks" data-testid="tab-marks">My Marks</TabsTrigger>
          <TabsTrigger value="defaulters" data-testid="tab-defaulters">Defaulters</TabsTrigger>
          <TabsTrigger value="students" data-testid="tab-students">Student List</TabsTrigger>
          <TabsTrigger value="results" data-testid="tab-results">Results</TabsTrigger>
        </TabsList>

        <TabsContent value="marks" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="w-6 h-6" />
                  Cumulative Grade Point Average (CGPA)
                </CardTitle>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Overall CGPA</p>
                  <p className="text-4xl font-bold text-primary" data-testid="text-cgpa">{calculateCGPA()}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {semesterMarks.map((sem) => (
                  <div key={sem.semester} className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Semester {sem.semester}</p>
                    <p className="text-2xl font-bold" data-testid={`text-sgpa-${sem.semester}`}>{sem.sgpa}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {semesterMarks.map((sem) => (
            <Card key={sem.semester}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Semester {sem.semester}</span>
                  <Badge variant="secondary">SGPA: {sem.sgpa}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Course Code</TableHead>
                      <TableHead>Course Name</TableHead>
                      <TableHead className="text-center">Credits</TableHead>
                      <TableHead className="text-center">Grade</TableHead>
                      <TableHead className="text-center">Grade Point</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sem.subjects.map((subject) => (
                      <TableRow key={subject.code} data-testid={`row-subject-${subject.code}`}>
                        <TableCell className="font-medium">{subject.code}</TableCell>
                        <TableCell>{subject.name}</TableCell>
                        <TableCell className="text-center">{subject.credits}</TableCell>
                        <TableCell className="text-center">
                          <span className={`font-semibold ${getGradeColor(subject.grade)}`}>
                            {subject.grade}
                          </span>
                        </TableCell>
                        <TableCell className="text-center font-mono">{subject.gradePoint}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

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
