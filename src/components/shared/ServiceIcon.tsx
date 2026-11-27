import React from "react";
import {
  Activity,
  Leaf,
  Scale,
  Smile,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import type { HealthcareService } from "@/data/services";

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: HealthcareService["iconName"];
  className?: string;
}) {
  switch (name) {
    case "Sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "Stethoscope":
      return <Stethoscope className={className} aria-hidden="true" />;
    case "Leaf":
      return <Leaf className={className} aria-hidden="true" />;
    case "Scale":
      return <Scale className={className} aria-hidden="true" />;
    case "Smile":
      return <Smile className={className} aria-hidden="true" />;
    case "Activity":
      return <Activity className={className} aria-hidden="true" />;
  }
}
