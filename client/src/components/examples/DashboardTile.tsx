import DashboardTile from "../DashboardTile";
import { Bell } from "lucide-react";

export default function DashboardTileExample() {
  return (
    <div className="p-6">
      <DashboardTile
        title="Notice Board"
        description="View all announcements and important notices"
        icon={Bell}
        href="/notices"
        count={3}
        iconColor="text-primary"
      />
    </div>
  );
}
