import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";
import { useState } from "react";

interface TimeSlot {
  time: string;
  monday?: ClassInfo;
  tuesday?: ClassInfo;
  wednesday?: ClassInfo;
  thursday?: ClassInfo;
  friday?: ClassInfo;
}

interface ClassInfo {
  course: string;
  code: string;
  room: string;
  type: "lecture" | "lab" | "tutorial";
}

export default function Timetable() {
  //todo: remove mock functionality
  const [schedule] = useState<TimeSlot[]>([
    {
      time: "9:00 AM - 10:00 AM",
      monday: { course: "Digital Signal Processing", code: "ENTC501", room: "Room 301", type: "lecture" },
      wednesday: { course: "Digital Signal Processing", code: "ENTC501", room: "Room 301", type: "lecture" },
      friday: { course: "Database Management Systems", code: "ENTC502", room: "Room 205", type: "lecture" },
    },
    {
      time: "10:00 AM - 11:00 AM",
      tuesday: { course: "VLSI Design", code: "ENTC503", room: "Lab 1", type: "lab" },
      thursday: { course: "Microcontrollers", code: "ENTC504", room: "Room 402", type: "lecture" },
      friday: { course: "Database Management Systems", code: "ENTC502", room: "Lab 2", type: "lab" },
    },
    {
      time: "11:00 AM - 12:00 PM",
      monday: { course: "Microcontrollers", code: "ENTC504", room: "Room 402", type: "lecture" },
      wednesday: { course: "VLSI Design", code: "ENTC503", room: "Room 305", type: "lecture" },
    },
    {
      time: "2:00 PM - 3:00 PM",
      tuesday: { course: "Digital Signal Processing", code: "ENTC501", room: "Room 201", type: "tutorial" },
      thursday: { course: "Database Management Systems", code: "ENTC502", room: "Room 203", type: "tutorial" },
    },
  ]);

  const getTypeColor = (type: ClassInfo["type"]) => {
    switch (type) {
      case "lecture":
        return "bg-primary text-primary-foreground";
      case "lab":
        return "bg-chart-2 text-white";
      case "tutorial":
        return "bg-chart-4 text-white";
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-4xl font-bold mb-2" data-testid="text-page-title">Timetable</h1>
        <p className="text-muted-foreground">Weekly class schedule</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Semester 5 - Weekly Schedule
          </CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-6 gap-2 mb-2">
              <div className="font-semibold text-sm text-muted-foreground">Time</div>
              <div className="font-semibold text-sm text-center">Monday</div>
              <div className="font-semibold text-sm text-center">Tuesday</div>
              <div className="font-semibold text-sm text-center">Wednesday</div>
              <div className="font-semibold text-sm text-center">Thursday</div>
              <div className="font-semibold text-sm text-center">Friday</div>
            </div>
            
            {schedule.map((slot, index) => (
              <div key={index} className="grid grid-cols-6 gap-2 mb-2" data-testid={`row-timeslot-${index}`}>
                <div className="flex items-center text-sm font-medium">{slot.time}</div>
                {["monday", "tuesday", "wednesday", "thursday", "friday"].map((day) => {
                  const classInfo = slot[day as keyof Omit<TimeSlot, "time">];
                  return (
                    <div key={day} className="min-h-[80px]">
                      {classInfo ? (
                        <div className={`p-3 rounded-md ${getTypeColor(classInfo.type)} h-full`}>
                          <p className="text-xs font-semibold mb-1">{classInfo.code}</p>
                          <p className="text-xs mb-1 line-clamp-2">{classInfo.course}</p>
                          <Badge variant="secondary" className="text-xs h-5">
                            {classInfo.room}
                          </Badge>
                        </div>
                      ) : (
                        <div className="h-full bg-muted/30 rounded-md" />
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-sm bg-primary" />
          <span className="text-sm">Lecture</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-sm bg-chart-2" />
          <span className="text-sm">Lab</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-sm bg-chart-4" />
          <span className="text-sm">Tutorial</span>
        </div>
      </div>
    </div>
  );
}
