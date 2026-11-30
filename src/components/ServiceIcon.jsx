import React from "react";
import {
  BadgeCheck,
  BookOpen,
  Flame,
  GraduationCap,
  HandHeart,
  Heart,
  HeartHandshake,
  Landmark,
  ReceiptText,
  Scale,
  ShieldCheck,
  Sprout,
  Stethoscope,
  Trees,
  Users,
  UsersRound,
  Utensils,
} from "lucide-react";

const icons = {
  BadgeCheck,
  BookOpen,
  Flame,
  GraduationCap,
  HandHeart,
  Heart,
  HeartHandshake,
  Landmark,
  ReceiptText,
  Scale,
  ShieldCheck,
  Sprout,
  Stethoscope,
  Trees,
  Users,
  UsersRound,
  Utensils,
};

export default function ServiceIcon({ name, size = 22, strokeWidth = 1.6, className = "" }) {
  const Icon = icons[name] || HeartHandshake;
  return <Icon size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
}
