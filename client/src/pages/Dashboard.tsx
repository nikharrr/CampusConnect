import DashboardTile from "@/components/DashboardTile";
import { Bell, BookOpen, BarChart3, Users, ClipboardList } from "lucide-react";

export default function Dashboard() {
  //todo: remove mock functionality
  const tiles = [
    {
      title: "Notice Board",
      description: "View all announcements and important notices from faculty",
      icon: Bell,
      href: "/notices",
      count: 3,
      iconColor: "text-primary",
    },
    {
      title: "Courses",
      description: "Access your enrolled courses, materials, and attendance",
      icon: BookOpen,
      href: "/courses",
      count: 0,
      iconColor: "text-chart-2",
    },
    {
      title: "Reports",
      description: "View academic reports, results, and student lists",
      icon: BarChart3,
      href: "/reports",
      count: 0,
      iconColor: "text-chart-5",
    },
    {
      title: "Faculty",
      description: "Contact information and office hours of faculty members",
      icon: Users,
      href: "/faculty",
      count: 0,
      iconColor: "text-chart-4",
    },
    {
      title: "Assignments",
      description: "Submit assignments and track submission deadlines",
      icon: ClipboardList,
      href: "/assignments",
      count: 2,
      iconColor: "text-destructive",
    },
  ];

  return (
    <div className="p-6 md:p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2" data-testid="text-welcome">Welcome back!</h1>
        <p className="text-muted-foreground" data-testid="text-semester">Semester 5 • Electronics and Telecommunication Engineering</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tiles.map((tile) => (
          <DashboardTile key={tile.title} {...tile} />
        ))}
      </div>
    </div>
  );
}
