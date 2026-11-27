import React from 'react';
import {
  Wrench,
  Cpu,
  Cog,
  Layers,
  Disc,
  Zap,
  Compass,
  Droplets,
  ThermometerSnowflake,
  CheckSquare,
  BatteryCharging,
  ShieldCheck,
  ShieldAlert,
  Car,
  Crosshair,
  Clock,
  Users,
  Award,
  Calendar,
  Search,
  CheckCircle,
  HelpCircle
} from 'lucide-react';

const iconRegistry = {
  Wrench,
  Cpu,
  Cog,
  Layers,
  Disc,
  Zap,
  Compass,
  Droplets,
  ThermometerSnowflake,
  CheckSquare,
  BatteryCharging,
  ShieldCheck,
  ShieldAlert,
  Car,
  Crosshair,
  Clock,
  Users,
  Award,
  Calendar,
  Search,
  CheckCircle,
};

export default function Icon({ name, className = "w-5 h-5", ...props }) {
  const IconComponent = iconRegistry[name] || HelpCircle;
  return <IconComponent className={className} {...props} />;
}
