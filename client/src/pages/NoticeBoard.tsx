import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Paperclip } from "lucide-react";
import { format } from "date-fns";

type Priority = "urgent" | "important" | "info";

interface Notice {
  id: string;
  title: string;
  content: string;
  author: string;
  date: Date;
  priority: Priority;
  pinned: boolean;
  attachments?: number;
}

export default function NoticeBoard() {
  //todo: remove mock functionality
  const [notices] = useState<Notice[]>([
    {
      id: "1",
      title: "Mid-Semester Examination Schedule",
      content: "The mid-semester examinations will be conducted from March 15th to March 22nd. Please check the detailed timetable on the course portal.",
      author: "Dr. Priya Sharma",
      date: new Date(2025, 2, 1),
      priority: "urgent",
      pinned: true,
      attachments: 1,
    },
    {
      id: "2",
      title: "Guest Lecture on 5G Technology",
      content: "A guest lecture on 5G Communication Systems and Applications will be conducted by Prof. Rajesh Kulkarni on March 10th at 2:00 PM in Auditorium A.",
      author: "Dr. Snehal Deshmukh",
      date: new Date(2025, 2, 5),
      priority: "important",
      pinned: false,
    },
    {
      id: "3",
      title: "Library Resources Update",
      content: "New digital resources have been added to the library portal. Students can now access over 500 new journals and e-books related to Electronics and Telecommunication.",
      author: "Library Administration",
      date: new Date(2025, 1, 28),
      priority: "info",
      pinned: false,
    },
  ]);

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case "urgent":
        return "border-l-4 border-l-destructive";
      case "important":
        return "border-l-4 border-l-chart-4";
      case "info":
        return "border-l-4 border-l-primary";
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-4xl font-bold mb-2" data-testid="text-page-title">Notice Board</h1>
        <p className="text-muted-foreground">Important announcements and updates</p>
      </div>

      <div className="space-y-4">
        {notices.map((notice) => (
          <Card
            key={notice.id}
            className={`p-6 ${getPriorityColor(notice.priority)}`}
            data-testid={`card-notice-${notice.id}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-lg font-semibold" data-testid={`text-notice-title-${notice.id}`}>
                    {notice.title}
                  </h3>
                  {notice.pinned && (
                    <Badge variant="secondary" data-testid={`badge-pinned-${notice.id}`}>Pinned</Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mb-1">
                  {notice.author} • {format(notice.date, "MMM dd, yyyy")}
                </p>
              </div>
              {notice.attachments && (
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Paperclip className="w-4 h-4" />
                  <span className="text-sm">{notice.attachments}</span>
                </div>
              )}
            </div>
            <p className="text-sm" data-testid={`text-notice-content-${notice.id}`}>
              {notice.content}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}
