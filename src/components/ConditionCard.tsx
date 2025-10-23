import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Droplets, Wind, CircleDot, Circle, Sun, ScanLine, Palette, Flame, Grid3x3 } from "lucide-react";
import { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Droplets,
  Wind,
  CircleDot,
  Circle,
  Sun,
  ScanLine,
  Palette,
  Flame,
  Grid3x3
};

interface ConditionCardProps {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export function ConditionCard({ id, title, description, icon }: ConditionCardProps) {
  const Icon = iconMap[icon] || Droplets;
  
  return (
    <Link to={`/condition/${id}`} className="group">
      <Card className="h-full transition-all duration-300 hover:shadow-lg hover:scale-105 hover:border-primary animate-fade-in bg-gradient-to-br from-card to-card/50">
        <CardHeader className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <Icon className="h-6 w-6" />
            </div>
            <CardTitle className="text-xl group-hover:text-primary transition-colors">
              {title}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <CardDescription className="line-clamp-3 text-sm mb-3">
            {description}
          </CardDescription>
          <div className="flex items-center text-sm text-primary font-medium group-hover:gap-2 transition-all">
            Learn more
            <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
