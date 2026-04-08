import type { ReactNode } from "react";
import {
  BarChart3,
  ContactRound,
  Crown,
  LayoutDashboard,
  MessageSquareHeart,
  ShieldCheck,
  Store,
  Users,
} from "lucide-react";

export type RouteKey = "dashboard" | "members";

export const sidebarGroups = [
  {
    label: "Overview",
    items: [
      {
        id: "dashboard",
        label: "Dashboard",
        icon: <LayoutDashboard size={18} />,
      },
      {
        id: "members",
        label: "Member List",
        icon: <Users size={18} />,
        badge: "248",
      },
    ],
  },
  {
    label: "CRM Signals",
    items: [
      {
        id: "segments",
        label: "Segments",
        icon: <BarChart3 size={18} />,
        disabled: true,
      },
      {
        id: "campaigns",
        label: "Campaigns",
        icon: <MessageSquareHeart size={18} />,
        disabled: true,
      },
    ],
  },
];

export const userProfile = {
  name: "Mali Sellsuki",
  avatar: "",
};

export const dashboardStats = [
  {
    title: "สมาชิกทั้งหมด",
    value: "12,480",
    trend: { direction: "up" as const, value: 14 },
    trendLabel: "เทียบเดือนก่อน",
  },
  {
    title: "สมาชิกใหม่ 7 วัน",
    value: "348",
    trend: { direction: "up" as const, value: 9 },
    trendLabel: "การเติบโตต่อเนื่อง",
  },
  {
    title: "Active loyalty",
    value: "81%",
    trend: { direction: "up" as const, value: 6 },
    trendLabel: "เข้าใช้งานภายใน 30 วัน",
  },
  {
    title: "Risk members",
    value: "64",
    trend: { direction: "down" as const, value: 11 },
    trendLabel: "ลดลงจากแคมเปญ retention",
  },
];

export const growthSeries = [
  {
    name: "New Members",
    data: [
      { label: "Jan", value: 120 },
      { label: "Feb", value: 158 },
      { label: "Mar", value: 176 },
      { label: "Apr", value: 210 },
      { label: "May", value: 244 },
      { label: "Jun", value: 270 },
    ],
  },
];

export const channelSeries = [
  {
    name: "Acquisition",
    data: [
      { label: "LINE OA", value: 420 },
      { label: "Website", value: 260 },
      { label: "POS", value: 180 },
      { label: "Campaign", value: 140 },
    ],
  },
];

export const segmentData = [
  { label: "VIP", value: 1760 },
  { label: "Repeat", value: 4820 },
  { label: "New", value: 3140 },
  { label: "At Risk", value: 640 },
];

export const memberInsights: Array<{
  icon: ReactNode;
  title: string;
  subtitle: string;
  value: string;
}> = [
  {
    icon: <Crown size={18} />,
    title: "VIP มากที่สุด",
    subtitle: "สะสมยอดซื้อเกิน ฿15,000",
    value: "1,760 ราย",
  },
  {
    icon: <ShieldCheck size={18} />,
    title: "สมาชิกพร้อมต่อยอด",
    subtitle: "มี engagement สูงใน 14 วันล่าสุด",
    value: "2,418 ราย",
  },
  {
    icon: <Store size={18} />,
    title: "สาขาที่ active สูงสุด",
    subtitle: "Bangna Flagship",
    value: "34% ของยอดสมัคร",
  },
];

export type MemberRecord = {
  id: string;
  name: string;
  email: string;
  phone: string;
  tier: "VIP" | "Growth" | "New" | "Risk";
  status: "Active" | "Pending" | "Dormant";
  channel: "LINE OA" | "Website" | "POS";
  lastPurchase: string;
  lifetimeValue: string;
  points: number;
};

export const members: MemberRecord[] = [
  {
    id: "MBR-1001",
    name: "Nida Rattanakul",
    email: "nida@sellsuki.co",
    phone: "081-402-9011",
    tier: "VIP",
    status: "Active",
    channel: "LINE OA",
    lastPurchase: "02 Apr 2026",
    lifetimeValue: "฿28,400",
    points: 1280,
  },
  {
    id: "MBR-1002",
    name: "Pimlada K.",
    email: "pimlada.k@email.com",
    phone: "094-225-1143",
    tier: "Growth",
    status: "Active",
    channel: "Website",
    lastPurchase: "07 Apr 2026",
    lifetimeValue: "฿12,950",
    points: 820,
  },
  {
    id: "MBR-1003",
    name: "Anan Viroj",
    email: "anan.viroj@email.com",
    phone: "089-224-6652",
    tier: "New",
    status: "Pending",
    channel: "POS",
    lastPurchase: "01 Apr 2026",
    lifetimeValue: "฿2,350",
    points: 120,
  },
  {
    id: "MBR-1004",
    name: "Kanya P.",
    email: "kanya.p@email.com",
    phone: "098-881-2991",
    tier: "Risk",
    status: "Dormant",
    channel: "LINE OA",
    lastPurchase: "14 Feb 2026",
    lifetimeValue: "฿5,120",
    points: 305,
  },
  {
    id: "MBR-1005",
    name: "Suda Jindarat",
    email: "suda.j@email.com",
    phone: "082-645-7731",
    tier: "VIP",
    status: "Active",
    channel: "Website",
    lastPurchase: "06 Apr 2026",
    lifetimeValue: "฿19,880",
    points: 990,
  },
  {
    id: "MBR-1006",
    name: "Thanapon M.",
    email: "thanapon.m@email.com",
    phone: "095-312-7724",
    tier: "Growth",
    status: "Active",
    channel: "LINE OA",
    lastPurchase: "04 Apr 2026",
    lifetimeValue: "฿9,640",
    points: 670,
  },
  {
    id: "MBR-1007",
    name: "Jira Wong",
    email: "jira.w@email.com",
    phone: "080-602-2338",
    tier: "New",
    status: "Pending",
    channel: "POS",
    lastPurchase: "08 Apr 2026",
    lifetimeValue: "฿1,540",
    points: 90,
  },
  {
    id: "MBR-1008",
    name: "Orathai C.",
    email: "orathai.c@email.com",
    phone: "086-905-4112",
    tier: "Risk",
    status: "Dormant",
    channel: "Website",
    lastPurchase: "03 Mar 2026",
    lifetimeValue: "฿4,730",
    points: 250,
  },
];

export const memberListStats = [
  {
    title: "Members ทั้งหมด",
    value: "248",
    trend: { direction: "up" as const, value: 12 },
    trendLabel: "จากสัปดาห์ก่อน",
  },
  {
    title: "Active",
    value: "192",
    trend: { direction: "up" as const, value: 4 },
    trendLabel: "engagement สูง",
  },
  {
    title: "Pending Verify",
    value: "22",
    trend: { direction: "neutral" as const, value: 0 },
    trendLabel: "รอตรวจสอบ",
  },
  {
    title: "Dormant",
    value: "34",
    trend: { direction: "down" as const, value: 8 },
    trendLabel: "ลดลงหลังยิงแคมเปญ",
  },
];

export const memberFilterConfig = [
  {
    key: "status",
    label: "Status",
    type: "single",
    options: [
      { label: "All", value: "all" },
      { label: "Active", value: "Active" },
      { label: "Pending", value: "Pending" },
      { label: "Dormant", value: "Dormant" },
    ],
  },
  {
    key: "tier",
    label: "Tier",
    type: "single",
    options: [
      { label: "All", value: "all" },
      { label: "VIP", value: "VIP" },
      { label: "Growth", value: "Growth" },
      { label: "New", value: "New" },
      { label: "Risk", value: "Risk" },
    ],
  },
  {
    key: "channel",
    label: "ช่องทาง",
    type: "single",
    options: [
      { label: "All", value: "all" },
      { label: "LINE OA", value: "LINE OA" },
      { label: "Website", value: "Website" },
      { label: "POS", value: "POS" },
    ],
  },
];

export const memberStatusTone: Record<MemberRecord["status"], "success" | "warning" | "secondary"> = {
  Active: "success",
  Pending: "warning",
  Dormant: "secondary",
};

export const memberTierTone: Record<MemberRecord["tier"], "default" | "success" | "warning" | "destructive"> = {
  VIP: "default",
  Growth: "success",
  New: "warning",
  Risk: "destructive",
};

export const dashboardBreadcrumbs = [
  { label: "CRM" },
  { label: "Dashboard" },
];

export const memberBreadcrumbs = [
  { label: "CRM" },
  { label: "Member List" },
];

export const quickActions = [
  {
    title: "Import members",
    description: "อัปโหลดรายชื่อจาก CSV และ map ฟิลด์สมาชิก",
    icon: <ContactRound size={18} />,
  },
  {
    title: "Create segment",
    description: "คัดกลุ่มเพื่อยิง campaign retention หรือ VIP care",
    icon: <Users size={18} />,
  },
];
