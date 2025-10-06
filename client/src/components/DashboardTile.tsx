import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";

interface DashboardTileProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  count?: number;
  iconColor?: string;
}

export default function DashboardTile({
  title,
  description,
  icon: Icon,
  href,
  count,
  iconColor = "text-primary",
}: DashboardTileProps) {
  return (
    <Link href={href}>
      <Card className="p-6 min-h-[160px] flex flex-col hover-elevate active-elevate-2 cursor-pointer transition-all">
        <div className="flex items-start justify-between mb-3">
          <Icon className={`w-12 h-12 ${iconColor}`} />
          {count !== undefined && count > 0 && (
            <Badge variant="secondary" data-testid={`badge-count-${title.toLowerCase().replace(/\s+/g, '-')}`}>
              {count} new
            </Badge>
          )}
        </div>
        <h3 className="text-xl font-semibold mb-2" data-testid={`text-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2" data-testid={`text-description-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {description}
        </p>
      </Card>
    </Link>
  );
}
