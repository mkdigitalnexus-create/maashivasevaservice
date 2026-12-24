"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Check,
  ChevronRight,
  CircleAlert,
  ClipboardList,
  Database,
  ExternalLink,
  FileArchive,
  FileText,
  Filter,
  Globe2,
  HandCoins,
  Images,
  Languages,
  Layers3,
  LayoutDashboard,
  Lock,
  LogIn,
  Megaphone,
  Menu,
  MessageSquare,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Trash2,
  Upload,
  UserCog,
  Users,
  X,
} from "lucide-react";
import { Brand } from "../components/Brand";
import { campaigns as publicCampaigns } from "../data/site";
import { api } from "../services/api";
import { clearDemonstrationData, getDonationIntents, getEnquiries, getVolunteers } from "../services/storage";
import {
  seedCampaigns,
  seedDocuments,
  seedDonations,
  seedEnquiries,
  seedGallery,
  seedPages,
  seedSeo,
  seedServices,
  seedSettings,
  seedTrustees,
  seedVolunteers,
  userRoles,
} from "./adminData";

const navGroups = [
  { label: "Overview", items: [{ id: "overview", label: "Dashboard", icon: LayoutDashboard }] },
  {
    label: "Website content",
    items: [
      { id: "pages", label: "Website pages", icon: FileText },
      { id: "pages-en", label: "English content", icon: Languages },
      { id: "pages-hi", label: "Hindi content", icon: Globe2 },
      { id: "services", label: "Service categories", icon: Layers3 },
      { id: "campaigns", label: "Activities & campaigns", icon: Megaphone },
      { id: "gallery", label: "Gallery", icon: Images },
    ],
  },
  {
    label: "Community",
    items: [
      { id: "volunteers", label: "Volunteers", icon: Users },
      { id: "donations", label: "Donation records", icon: HandCoins },
      { id: "enquiries", label: "Contact enquiries", icon: MessageSquare },
    ],
  },
  {
    label: "Governance",
    items: [
      { id: "documents", label: "Documents", icon: FileArchive },
      { id: "trustees", label: "Trustees", icon: UserCog },
      { id: "seo", label: "SEO management", icon: Search },
    ],
  },
  {
    label: "System",
    items: [
      { id: "roles", label: "Roles & permissions", icon: ShieldCheck },
      { id: "settings", label: "Website settings", icon: Settings },
    ],
  },
];

const allModules = navGroups.flatMap((group) => group.items);

const editorSchemas = {
  pages: {
    label: "page",
    fields: [
      { key: "title.en", label: "Page title (English)", type: "text", required: true },
      { key: "title.hi", label: "Page title (Hindi)", type: "text", required: true },
      { key: "route", label: "Route path", type: "text", required: true, hint: "For example /about. New routes require a frontend component." },
      { key: "status", label: "Publication status", type: "select", options: ["published", "draft"] },
      { key: "en", label: "English content preview", type: "textarea" },
      { key: "hi", label: "Hindi content preview", type: "textarea" },
    ],
    defaults: { title: { en: "", hi: "" }, route: "/", status: "draft", en: "", hi: "" },
  },
  services: {
    label: "service category",
    fields: [
      { key: "title.en", label: "Service title (English)", type: "text", required: true },
      { key: "title.hi", label: "Service title (Hindi)", type: "text", required: true },
      { key: "slug", label: "URL slug", type: "text", required: true },
      { key: "status", label: "Publication status", type: "select", options: ["published", "draft"] },
      { key: "image", label: "Local image path", type: "text", hint: "Uploads are not connected. Use a path inside /assets/images/." },
    ],
    defaults: { title: { en: "", hi: "" }, slug: "", status: "draft", image: "/assets/images/services/food-distribution.jpg", objectives: 0 },
  },
  campaigns: {
    label: "campaign",
    fields: [
      { key: "title.en", label: "Campaign title (English)", type: "text", required: true },
      { key: "title.hi", label: "Campaign title (Hindi)", type: "text", required: true },
      { key: "category.en", label: "Category (English)", type: "text" },
      { key: "category.hi", label: "Category (Hindi)", type: "text" },
      { key: "date.en", label: "Date / period (English)", type: "text" },
      { key: "date.hi", label: "Date / period (Hindi)", type: "text" },
      { key: "location.en", label: "Location (English)", type: "text" },
      { key: "location.hi", label: "Location (Hindi)", type: "text" },
      { key: "status", label: "Status", type: "select", options: ["planned", "draft", "completed"] },
      { key: "image", label: "Local image path", type: "text" },
      { key: "description.en", label: "Description (English)", type: "textarea" },
      { key: "description.hi", label: "Description (Hindi)", type: "textarea" },
    ],
    defaults: { title: { en: "", hi: "" }, category: { en: "", hi: "" }, date: { en: "", hi: "" }, location: { en: "", hi: "" }, status: "draft", image: "/assets/images/services/food-distribution.jpg", description: { en: "", hi: "" } },
  },
  gallery: {
    label: "gallery item",
    fields: [
      { key: "title.en", label: "Image title (English)", type: "text", required: true },
      { key: "title.hi", label: "Image title (Hindi)", type: "text", required: true },
      { key: "category", label: "Category", type: "select", options: ["social", "food", "medical", "education", "women", "environment", "animal", "other"] },
      { key: "src", label: "Local image path", type: "text", required: true, hint: "File uploads are not implemented. Use a verified local asset path." },
      { key: "alt", label: "Alt text", type: "text" },
    ],
    defaults: { title: { en: "", hi: "" }, category: "social", src: "/assets/images/activities/volunteers-team.jpg", alt: "", featured: false },
  },
  documents: {
    label: "document",
    fields: [
      { key: "title.en", label: "Document title (English)", type: "text", required: true },
      { key: "title.hi", label: "Document title (Hindi)", type: "text", required: true },
      { key: "type", label: "File type", type: "select", options: ["PDF", "Policy", "—"] },
      { key: "status", label: "Publication status", type: "select", options: ["available", "pending", "restricted"] },
      { key: "file", label: "Local file path", type: "text", hint: "Uploads are not implemented. Only metadata is edited here." },
    ],
    defaults: { title: { en: "", hi: "" }, type: "PDF", status: "pending", file: "", note: { en: "Awaiting publication", hi: "प्रकाशन प्रतीक्षित" } },
  },
  trustees: {
    label: "trustee",
    fields: [
      { key: "name.en", label: "Trustee name (English)", type: "text", required: true },
      { key: "name.hi", label: "Trustee name (Hindi)", type: "text", required: true },
      { key: "roleKey", label: "Role", type: "select", options: ["founder", "secretary", "trustee", "treasurer"] },
      { key: "bio", label: "Approved biography", type: "textarea", hint: "Leave blank until an authentic, approved biography is supplied." },
      { key: "photo", label: "Local photograph path", type: "text", hint: "Do not invent or upload a photo without consent and verification." },
    ],
    defaults: { name: { en: "", hi: "" }, roleKey: "trustee", bio: "", photo: "", note: "Photograph and approved biography pending", published: true },
  },
};

const fieldValue = (item, path) => path.split(".").reduce((value, key) => (value == null ? undefined : value[key]), item);

function applyPath(object, path, value) {
  const parts = path.split(".");
  const next = JSON.parse(JSON.stringify(object));
  let cursor = next;
  parts.forEach((part, index) => {
    if (index === parts.length - 1) cursor[part] = value;
    else {
      if (!cursor[part] || typeof cursor[part] !== "object") cursor[part] = {};
      cursor = cursor[part];
    }
  });
  return next;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function readLocalVolunteers() {
  return getVolunteers().map((item, index) => ({
    id: item.id || `local-v-${index}`,
    name: item.name || "Local demonstration submission",
    email: item.email || "Not provided",
    phone: item.phone || "Not provided",
    city: item.city || "—",
    state: item.state || "—",
    interests: Array.isArray(item.interests) ? item.interests.join(", ") : item.interests || "—",
    availability: item.availability || "—",
    status: "New",
    submittedAt: (item.submittedAt || "").slice(0, 10) || today(),
    source: "browser-demo",
    message: item.message || "",
    skills: item.skills || "",
  }));
}

function readLocalEnquiries() {
  return getEnquiries().map((item, index) => ({
    id: item.id || `local-e-${index}`,
    name: item.name || "Local demonstration submission",
    email: item.email || "Not provided",
    phone: item.phone || "—",
    subject: item.subjectLabel || item.subject || "General enquiry",
    message: item.message || "—",
    status: "New",
    date: (item.submittedAt || "").slice(0, 10) || today(),
    source: "browser-demo",
  }));
}

function readLocalDonationIntents() {
  return getDonationIntents().map((item, index) => ({
    id: item.id || `local-d-${index}`,
    donor: item.donorName || "Local demonstration submission",
    purpose: item.purpose || "—",
    amount: Number(item.amount) || 0,
    status: "Demo intent",
    payment: "No payment collected",
    date: (item.submittedAt || "").slice(0, 10) || today(),
    source: "browser-demo",
  }));
}

const statusStyle = {
  published: "border-emerald-700/25 bg-emerald-50 text-emerald-800",
  planned: "border-gold-dark/30 bg-gold/10 text-gold-dark",
  draft: "border-slate-300 bg-slate-50 text-slate-600",
  completed: "border-maroon/25 bg-maroon/5 text-maroon",
  available: "border-emerald-700/25 bg-emerald-50 text-emerald-800",
  pending: "border-amber-700/25 bg-amber-50 text-amber-800",
  restricted: "border-slate-300 bg-slate-50 text-slate-600",
  New: "border-blue-700/25 bg-blue-50 text-blue-800",
  Reviewing: "border-amber-700/25 bg-amber-50 text-amber-800",
  Resolved: "border-emerald-700/25 bg-emerald-50 text-emerald-800",
  Archived: "border-slate-300 bg-slate-50 text-slate-600",
  "Demo intent": "border-gold-dark/30 bg-gold/10 text-gold-dark",
  "Reviewed (demo)": "border-emerald-700/25 bg-emerald-50 text-emerald-800",
  Paid: "border-emerald-700/25 bg-emerald-50 text-emerald-800",
  Verified: "border-emerald-700/25 bg-emerald-50 text-emerald-800",
};

function Status({ children, className = "" }) {
  const label = typeof children === "object" ? "—" : children;
  return (
    <span className={`inline-flex whitespace-nowrap border px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] ${statusStyle[label] || "border-line bg-slate-50 text-slate-600"} ${className}`}>
      {label}
    </span>
  );
}

function AdminButton({ children, icon: Icon, onClick, variant = "navy", className = "", type = "button", ...props }) {
  const styles = {
    navy: "bg-navy text-ivory hover:bg-navy-soft",
    gold: "bg-gold text-navy hover:bg-[#e3c254]",
    ghost: "border border-line bg-white text-navy hover:border-gold",
    danger: "border border-maroon/30 text-maroon hover:bg-maroon hover:text-white",
  };
  return (
    <button type={type} onClick={onClick} className={`inline-flex min-h-[34px] items-center justify-center gap-1.5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] transition ${styles[variant]} ${className}`} {...props}>
      {Icon ? <Icon size={13} aria-hidden="true" /> : null}
      {children}
    </button>
  );
}

function IconButton({ label, onClick, icon: Icon, danger = false, active = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`flex h-7 w-7 items-center justify-center border transition ${
        danger ? "border-maroon/25 text-maroon hover:bg-maroon hover:text-white" : active ? "border-gold bg-gold text-navy" : "border-line text-slate-500 hover:border-gold hover:text-navy"
      }`}
    >
      <Icon size={13} aria-hidden="true" />
    </button>
  );
}

function AdminBanner() {
  return (
    <div className="flex flex-wrap items-start gap-2 border border-amber-700/25 bg-amber-50 px-4 py-2.5 text-[10px] leading-5 text-amber-900">
      <CircleAlert size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
      <p>
        <strong>Demonstration workspace.</strong> No authentication, database, file upload, email delivery or payment processing is connected. Changes are held only for this browser session. Never enter real beneficiary, donor or identity data.
      </p>
    </div>
  );
}

function ModuleHeader({ eyebrow, title, description, action, children }) {
  return (
    <div className="border-b border-line bg-white px-4 py-5 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-gold-dark">{eyebrow}</p>
          <h1 className="mt-1 font-sans text-[1.4rem] font-semibold tracking-tight text-navy">{title}</h1>
          {description ? <p className="mt-1 max-w-2xl text-[11px] leading-5 text-slate-500">{description}</p> : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      {children}
    </div>
  );
}

function TableModule({ eyebrow, title, description, action, rows, columns, searchFields, filters, notice }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const matchesQuery = !query || searchFields.some((field) => String(fieldValue(row, field) ?? "").toLowerCase().includes(query.toLowerCase()));
      const matchesFilter = filter === "all" || String(row.status) === filter;
      return matchesQuery && matchesFilter;
    });
  }, [rows, query, filter, searchFields]);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <ModuleHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        action={action}
      >
        <div className="mt-4 flex flex-col justify-between gap-3 border-t border-line pt-3 sm:flex-row sm:items-center">
          <div className="relative w-full max-w-xs">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search records…" aria-label="Search records" className="h-8 w-full border border-line bg-white pl-8 pr-3 text-[10px] text-navy focus:border-gold focus:outline-none" />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {filters ? (
              <label className="flex items-center gap-1.5 text-[9px] text-slate-500">
                <Filter size={11} aria-hidden="true" />
                <select value={filter} onChange={(event) => setFilter(event.target.value)} className="h-8 border border-line bg-white px-2 text-[10px] text-navy focus:border-gold focus:outline-none">
                  <option value="all">All statuses</option>
                  {filters.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </label>
            ) : null}
            <span className="text-[9px] text-slate-400">{filteredRows.length} of {rows.length} records</span>
          </div>
        </div>
      </ModuleHeader>
      <div className="mt-5">
        {notice ? <AdminBanner /> : null}
        {notice ? <div className="mb-3" /> : null}
        <div className="overflow-x-auto border border-line bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line bg-[#f7f5ef]">
                {columns.map((column) => <th key={column.label} className="px-4 py-2.5 text-[8px] font-bold uppercase tracking-[0.12em] text-slate-500">{column.label}</th>)}
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => (
                <tr key={row.id} className="border-b border-line/70 transition last:border-0 hover:bg-ivory/40">
                  {columns.map((column) => <td key={column.label} className="px-4 py-3 align-middle text-[11px] text-slate-600">{column.render(row)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          {!filteredRows.length ? <div className="p-8 text-center text-[11px] text-slate-400">No records match this search.</div> : null}
        </div>
      </div>
    </div>
  );
}

function EditorModal({ module, item, values, setValues, onClose, onSave }) {
  const schema = editorSchemas[module];
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[150] flex items-start justify-center overflow-y-auto bg-navy-deep/60 p-4 sm:items-center">
      <button type="button" className="fixed inset-0 cursor-default" aria-label="Close dialog" onClick={onClose} tabIndex={-1} />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="relative my-4 w-full max-w-2xl border border-line bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-line bg-navy px-5 py-3.5 text-ivory">
          <div>
            <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-gold">{item ? "Edit record" : "Create record"} · Demo</p>
            <h2 className="mt-0.5 font-sans text-[15px] font-semibold">{item ? `Edit ${schema.label}` : `Add ${schema.label}`}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close editor" className="flex h-8 w-8 items-center justify-center border border-ivory/25 hover:border-gold hover:text-gold"><X size={15} /></button>
        </div>
        <form onSubmit={(event) => { event.preventDefault(); onSave(); }} className="max-h-[70vh] overflow-y-auto p-5">
          <div className="grid gap-3 sm:grid-cols-2">
            {schema.fields.map((field) => (
              <div key={field.key} className={field.type === "textarea" ? "sm:col-span-2" : ""}>
                <label htmlFor={`editor-${field.key}`} className="mb-1 block text-[9px] font-bold uppercase tracking-[0.1em] text-navy">
                  {field.label} {field.required ? <span className="text-maroon">*</span> : null}
                </label>
                {field.type === "textarea" ? (
                  <textarea id={`editor-${field.key}`} value={values[field.key] ?? ""} onChange={(event) => setValues({ ...values, [field.key]: event.target.value })} rows={3} className="w-full border border-line bg-white px-2.5 py-2 text-[11px] text-navy focus:border-gold focus:outline-none" required={field.required} />
                ) : field.type === "select" ? (
                  <select id={`editor-${field.key}`} value={values[field.key] ?? ""} onChange={(event) => setValues({ ...values, [field.key]: event.target.value })} className="h-9 w-full border border-line bg-white px-2.5 text-[11px] text-navy focus:border-gold focus:outline-none" required={field.required}>
                    {field.options.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                ) : (
                  <input id={`editor-${field.key}`} value={values[field.key] ?? ""} onChange={(event) => setValues({ ...values, [field.key]: event.target.value })} className="h-9 w-full border border-line bg-white px-2.5 text-[11px] text-navy focus:border-gold focus:outline-none" required={field.required} />
                )}
                {field.hint ? <p className="mt-1 text-[9px] leading-4 text-slate-400">{field.hint}</p> : null}
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
            <p className="text-[9px] leading-4 text-slate-400">Saved only in this session. No database is connected.</p>
            <div className="flex gap-2">
              <AdminButton variant="ghost" onClick={onClose}>Cancel</AdminButton>
              <AdminButton variant="gold" type="submit" icon={Check}>Save record</AdminButton>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

function RecordModal({ title, record, onClose }) {
  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-navy-deep/60 p-4">
      <button type="button" className="absolute inset-0" onClick={onClose} aria-label="Close details" tabIndex={-1} />
      <div className="relative max-h-[80vh] w-full max-w-lg overflow-y-auto border border-line bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-line bg-navy px-5 py-3.5 text-ivory">
          <h2 className="font-sans text-[14px] font-semibold">{title}</h2>
          <button type="button" onClick={onClose} className="flex h-8 w-8 items-center justify-center border border-ivory/25 hover:border-gold hover:text-gold" aria-label="Close details"><X size={15} /></button>
        </div>
        <dl className="divide-y divide-line px-5">
          {Object.entries(record).map(([key, value]) => {
            if (["id", "source"].includes(key)) return null;
            const display = typeof value === "object" ? JSON.stringify(value) : String(value || "—");
            return (
              <div key={key} className="grid grid-cols-[120px_1fr] gap-3 py-2.5">
                <dt className="text-[9px] font-bold uppercase tracking-[0.08em] text-slate-400">{key.replace(/([A-Z])/g, " $1")}</dt>
                <dd className="text-[11px] leading-5 text-navy">{display}</dd>
              </div>
            );
          })}
        </dl>
        <div className="border-t border-line p-4 text-right"><AdminButton variant="ghost" onClick={onClose}>Close</AdminButton></div>
      </div>
    </div>
  );
}

function Dashboard({ data, goto }) {
  const published = data.pages.filter((page) => page.status === "published").length;
  const stats = [
    { label: "Published pages", value: published, sub: `${data.pages.length} pages in workspace`, icon: FileText, accent: "text-emerald-700" },
    { label: "Campaign records", value: data.campaigns.length, sub: "Planning previews and drafts", icon: Megaphone, accent: "text-gold-dark" },
    { label: "Gallery images", value: data.gallery.length, sub: "Local illustrative imagery", icon: Images, accent: "text-maroon" },
    { label: "Volunteer enquiries", value: data.volunteers.length, sub: "Includes browser demo submissions", icon: Users, accent: "text-navy" },
    { label: "Donation records", value: data.donations.length, sub: `Total ₹${data.donations.reduce((s, r) => s + Number(r.amount || 0), 0).toLocaleString("en-IN")}`, icon: HandCoins, accent: "text-gold-dark" },
    { label: "Contact enquiries", value: data.enquiries.length, sub: "Demonstration + local entries", icon: MessageSquare, accent: "text-navy" },
  ];
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <ModuleHeader
        eyebrow="Dashboard overview"
        title="Good day, Administrator."
        description="A live summary of this demonstration workspace. Counts are calculated from the mock records currently in state and are not organisational impact statistics."
        action={<div className="flex gap-2"><AdminButton variant="ghost" icon={RefreshCw} onClick={() => window.location.reload()}>Refresh</AdminButton><AdminButton variant="gold" icon={Plus} onClick={() => goto("campaigns")}>New campaign</AdminButton></div>}
      />
      <div className="mt-5 space-y-4">
        <AdminBanner />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="border border-line bg-white p-4">
                <div className="flex items-start justify-between">
                  <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-slate-400">{stat.label}</p>
                  <Icon size={15} className={stat.accent} strokeWidth={1.6} aria-hidden="true" />
                </div>
                <p className="mt-1 font-sans text-[1.7rem] font-semibold tracking-tight text-navy">{stat.value}</p>
                <p className="mt-0.5 text-[9px] text-slate-400">{stat.sub}</p>
              </div>
            );
          })}
        </div>

        <div className="grid gap-4 xl:grid-cols-12">
          <section className="border border-line bg-white p-5 xl:col-span-8">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-gold-dark">Workspace activity</p>
                <h2 className="mt-1 font-sans text-[14px] font-semibold text-navy">Records by content type</h2>
              </div>
              <BarChart3 size={17} className="text-slate-300" aria-hidden="true" />
            </div>
            <div className="mt-5 flex h-40 items-end gap-3 border-b border-l border-line px-3 pb-0">
              {[
                { label: "Pages", value: data.pages.length, max: 20 },
                { label: "Services", value: data.services.length, max: 20 },
                { label: "Campaigns", value: data.campaigns.length, max: 20 },
                { label: "Gallery", value: data.gallery.length, max: 20 },
                { label: "Docs", value: data.documents.length, max: 20 },
                { label: "Trustees", value: data.trustees.length, max: 20 },
                { label: "Roles", value: data.roles.length, max: 20 },
              ].map((item) => (
                <div key={item.label} className="flex flex-1 flex-col items-center gap-1">
                  <span className="text-[9px] font-semibold text-navy">{item.value}</span>
                  <div className="w-full max-w-[34px] bg-navy" style={{ height: `${Math.max(8, (item.value / item.max) * 125)}px` }} aria-hidden="true" />
                  <span className="translate-y-5 pb-0.5 text-[8px] text-slate-400">{item.label}</span>
                </div>
              ))}
            </div>
            <div className="mt-7 flex items-center justify-between border-t border-line pt-3 text-[9px] text-slate-400">
              <span>Illustrative chart · demonstration data</span>
              <span>Updated this session</span>
            </div>
          </section>

          <section className="border border-line bg-white xl:col-span-4">
            <div className="border-b border-line px-4 py-3">
              <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-gold-dark">System readiness</p>
              <h2 className="mt-1 font-sans text-[13px] font-semibold text-navy">What is not production-ready</h2>
            </div>
            <div className="divide-y divide-line">
              {[
                { label: "Authentication", value: "Not implemented", tone: "pending" },
                { label: "Express / MongoDB API", value: "Not connected", tone: "pending" },
                { label: "File uploads", value: "Local paths only", tone: "pending" },
                { label: "Payment gateway", value: "Disabled", tone: "restricted" },
                { label: "Email delivery", value: "Not connected", tone: "pending" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-3 px-4 py-3">
                  <span className="text-[10px] text-slate-600">{item.label}</span>
                  <Status>{item.value}</Status>
                </div>
              ))}
            </div>
            <div className="border-t border-line bg-[#f7f5ef] p-4 text-[9px] leading-4 text-slate-500">
              This interface is prepared for a future authenticated backend. Demo status is intentionally visible.
            </div>
          </section>
        </div>

        <div className="grid gap-4 xl:grid-cols-12">
          <section className="border border-line bg-white xl:col-span-7">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-gold-dark">Recent records</p>
                <h2 className="mt-1 font-sans text-[13px] font-semibold text-navy">Latest workspace changes</h2>
              </div>
              <AdminButton variant="ghost" onClick={() => goto("pages")}>View pages</AdminButton>
            </div>
            <div className="divide-y divide-line">
              {[
                { title: "Home page", meta: "Website page · published", icon: FileText },
                { title: "Shiksha Setu: School Readiness Kits", meta: "Campaign · planning preview", icon: Megaphone },
                { title: "Gallery title & Hindi content", meta: "Gallery · local asset", icon: Images },
                { title: "Trust overview information note", meta: "Document · available", icon: FileArchive },
                { title: "Board of trustees", meta: "Trustee records · 5 members", icon: UserCog },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-center gap-3 px-4 py-2.5">
                    <span className="flex h-7 w-7 items-center justify-center bg-ivory text-gold-dark"><Icon size={13} /></span>
                    <div className="flex-1">
                      <p className="text-[10px] font-medium text-navy">{item.title}</p>
                      <p className="text-[9px] text-slate-400">{item.meta}</p>
                    </div>
                    <BadgeCheck size={13} className="text-emerald-600" aria-hidden="true" />
                  </div>
                );
              })}
            </div>
          </section>
          <section className="border border-line bg-navy p-5 text-ivory xl:col-span-5">
            <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-gold">Quick actions</p>
            <h2 className="mt-1 font-sans text-[14px] font-semibold">Manage the workspace</h2>
            <div className="mt-4 grid gap-2">
              {[
                { label: "Edit English content", target: "pages-en", icon: Languages },
                { label: "Edit Hindi content", target: "pages-hi", icon: Globe2 },
                { label: "Review new enquiries", target: "enquiries", icon: MessageSquare },
                { label: "Update transparency documents", target: "documents", icon: FileArchive },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button key={item.target} type="button" onClick={() => goto(item.target)} className="flex items-center justify-between border border-ivory/15 px-3 py-2.5 text-left text-[10px] text-ivory/75 transition hover:border-gold/50 hover:text-gold">
                    <span className="flex items-center gap-2"><Icon size={13} /> {item.label}</span>
                    <ChevronRight size={13} />
                  </button>
                );
              })}
            </div>
            <div className="mt-5 flex items-start gap-2 border-t border-ivory/15 pt-4 text-[9px] leading-4 text-ivory/45">
              <Lock size={12} className="mt-0.5 shrink-0" />
              No backend is connected. Do not use this workspace for real personal, financial or legal records.
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function ContentEditorModule({ language, pages, setPages }) {
  const isEn = language === "en";
  const [selectedId, setSelectedId] = useState(pages[0]?.id);
  const selected = pages.find((page) => page.id === selectedId) || pages[0];
  const [draftTitle, setDraftTitle] = useState(selected?.title?.[language] || "");
  const [draftContent, setDraftContent] = useState(selected?.[language] || "");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const page = pages.find((item) => item.id === selectedId) || pages[0];
    setDraftTitle(page?.title?.[language] || "");
    setDraftContent(page?.[language] || "");
    setSaved(false);
    // Reload the editor draft only when the selected page or language changes.
    // Content saves should retain their success acknowledgement.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId, language]);

  const save = (event) => {
    event.preventDefault();
    setPages((current) => current.map((page) => {
      if (page.id !== selected?.id) return page;
      const next = JSON.parse(JSON.stringify(page));
      next.title[language] = draftTitle;
      next[language] = draftContent;
      next.updated = today();
      return next;
    }));
    setSaved(true);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <ModuleHeader
        eyebrow={isEn ? "English content management" : "Hindi content management"}
        title={isEn ? "English website content" : "हिन्दी वेबसाइट सामग्री"}
        description={isEn ? "Update the English title and content summary for each page independently. Hindi content remains unchanged." : "प्रत्येक पृष्ठ के लिए हिन्दी शीर्षक और सामग्री सारांश स्वतंत्र रूप से अद्यतन करें। अंग्रेज़ी सामग्री अपरिवर्तित रहती है।"}
      />
      <div className="mt-5"><AdminBanner /></div>
      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <div className="border border-line bg-white lg:col-span-4">
          <div className="border-b border-line px-4 py-3">
            <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-slate-400">Website pages</p>
            <p className="mt-0.5 text-[10px] text-slate-500">{pages.length} records in demo</p>
          </div>
          <div className="max-h-[560px] divide-y divide-line overflow-y-auto">
            {pages.map((page) => (
              <button key={page.id} type="button" onClick={() => setSelectedId(page.id)} className={`flex w-full items-center justify-between gap-2 px-4 py-3 text-left transition ${selected?.id === page.id ? "border-l-2 border-gold bg-ivory" : "border-l-2 border-transparent hover:bg-[#faf8f2]"}`}>
                <div>
                  <p className="text-[10px] font-medium text-navy">{isEn ? page.title.en : page.title.hi}</p>
                  <p className="text-[8px] text-slate-400">{page.route} · {page.status}</p>
                </div>
                <ChevronRight size={12} className={selected?.id === page.id ? "text-gold-dark" : "text-slate-300"} />
              </button>
            ))}
          </div>
        </div>
        <div className="border border-line bg-white lg:col-span-8">
          {selected ? (
            <form onSubmit={save}>
              <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                <div>
                  <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-gold-dark">{isEn ? "Editorial language: English" : "संपादकीय भाषा: हिन्दी"}</p>
                  <h2 className="mt-0.5 font-sans text-[13px] font-semibold text-navy">{selected.route} · {selected.title.en}</h2>
                </div>
                <Status>{selected.status}</Status>
              </div>
              <div className="space-y-4 p-5">
                <div>
                  <label htmlFor="content-title" className="mb-1 block text-[9px] font-bold uppercase tracking-[0.1em] text-navy">Page title</label>
                  <input id="content-title" value={draftTitle} onChange={(event) => { setDraftTitle(event.target.value); setSaved(false); }} className="h-10 w-full border border-line px-3 text-[12px] text-navy focus:border-gold focus:outline-none" required />
                </div>
                <div>
                  <label htmlFor="content-body" className="mb-1 block text-[9px] font-bold uppercase tracking-[0.1em] text-navy">Content preview</label>
                  <textarea id="content-body" value={draftContent} onChange={(event) => { setDraftContent(event.target.value); setSaved(false); }} rows={10} className="w-full border border-line p-3 text-[12px] leading-6 text-navy focus:border-gold focus:outline-none" />
                  <p className="mt-1 text-[9px] text-slate-400">{draftContent.length} characters · This lightweight preview does not replace the structured page editor.</p>
                </div>
                {saved ? <div className="border border-emerald-700/25 bg-emerald-50 px-3 py-2 text-[10px] text-emerald-800">Saved to this demonstration session. No server or database write occurred.</div> : null}
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-3">
                <Link href={selected.route} className="inline-flex items-center gap-1 text-[9px] font-semibold text-slate-500 hover:text-navy">View page <ArrowUpRight size={11} /></Link>
                <AdminButton variant="gold" type="submit" icon={Check}>Save content</AdminButton>
              </div>
            </form>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function SeoModule({ seo, setSeo }) {
  const [selectedId, setSelectedId] = useState(seo[0]?.id);
  const selected = seo.find((item) => item.id === selectedId) || seo[0];
  const [draft, setDraft] = useState(selected);
  const [saved, setSaved] = useState(false);
  useEffect(() => { setDraft(selected); setSaved(false); }, [selectedId]);
  const save = (event) => { event.preventDefault(); setSeo((current) => current.map((item) => item.id === selected.id ? draft : item)); setSaved(true); };
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <ModuleHeader eyebrow="Search & sharing" title="SEO management" description="Manage English and Hindi page titles, meta descriptions and social-sharing previews. These values do not yet control production metadata automatically." />
      <div className="mt-5"><AdminBanner /></div>
      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <div className="border border-line bg-white lg:col-span-4">
          <div className="border-b border-line px-4 py-3"><p className="text-[9px] font-bold uppercase tracking-[0.1em] text-slate-400">Pages with SEO records</p></div>
          <div className="divide-y divide-line">
            {seo.map((item) => (
              <button key={item.id} type="button" onClick={() => setSelectedId(item.id)} className={`flex w-full items-center justify-between px-4 py-3 text-left ${selected?.id === item.id ? "border-l-2 border-gold bg-ivory" : "border-l-2 border-transparent hover:bg-[#faf8f2]"}`}>
                <div><p className="text-[10px] font-medium text-navy">{item.page}</p><p className="text-[8px] text-slate-400">{item.route}</p></div>
                <span className="text-[9px] text-emerald-700">Indexed</span>
              </button>
            ))}
          </div>
          <div className="border-t border-line p-4 text-[9px] leading-4 text-slate-400">Add SEO records through the page editor when additional public routes are implemented.</div>
        </div>
        {draft ? (
          <form onSubmit={save} className="border border-line bg-white lg:col-span-8">
            <div className="border-b border-line px-5 py-3.5"><p className="text-[9px] font-bold uppercase tracking-[0.12em] text-gold-dark">{draft.route}</p><h2 className="font-sans text-[13px] font-semibold text-navy">{draft.page} metadata</h2></div>
            <div className="grid gap-4 p-5 sm:grid-cols-2">
              {[
                { key: "titleEn", label: "SEO title (English)", max: 60 },
                { key: "titleHi", label: "SEO title (Hindi)", max: 60 },
                { key: "descEn", label: "Meta description (English)", max: 160, textarea: true },
                { key: "descHi", label: "Meta description (Hindi)", max: 160, textarea: true },
              ].map((field) => (
                <div key={field.key} className={field.textarea ? "sm:col-span-1" : "sm:col-span-2"}>
                  <label htmlFor={`seo-${field.key}`} className="mb-1 block text-[9px] font-bold uppercase tracking-[0.1em] text-navy">{field.label}</label>
                  {field.textarea ? (
                    <textarea id={`seo-${field.key}`} rows={4} maxLength={field.max} value={draft[field.key]} onChange={(event) => { setDraft({ ...draft, [field.key]: event.target.value }); setSaved(false); }} className="w-full border border-line p-2 text-[11px] text-navy focus:border-gold focus:outline-none" />
                  ) : (
                    <input id={`seo-${field.key}`} maxLength={field.max} value={draft[field.key]} onChange={(event) => { setDraft({ ...draft, [field.key]: event.target.value }); setSaved(false); }} className="h-9 w-full border border-line px-2.5 text-[11px] text-navy focus:border-gold focus:outline-none" />
                  )}
                  <p className="mt-1 text-[8px] text-slate-400">{draft[field.key].length}/{field.max} characters</p>
                </div>
              ))}
            </div>
            <div className="border-t border-line p-5">
              <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.1em] text-slate-400">Search preview</p>
              <div className="border border-line bg-white p-4">
                <p className="text-[9px] text-emerald-700">maashivasewasansthan.org › {draft.route.replace("/", "") || "home"}</p>
                <p className="mt-0.5 text-[13px] text-[#1a0dab]">{draft.titleEn || "Page title preview"}</p>
                <p className="mt-0.5 text-[10px] leading-4 text-slate-500">{draft.descEn || "Add a descriptive meta summary for this page."}</p>
              </div>
              <p className="mt-2 text-[8px] text-slate-400">Preview uses a placeholder domain. The verified production domain is not yet confirmed.</p>
            </div>
            <div className="flex items-center justify-between border-t border-line px-5 py-3">
              {saved ? <span className="text-[9px] text-emerald-700">Saved in demonstration session</span> : <span className="text-[9px] text-slate-400">Demo metadata only</span>}
              <AdminButton variant="gold" type="submit" icon={Check}>Save SEO</AdminButton>
            </div>
          </form>
        ) : null}
      </div>
    </div>
  );
}

function RolesModule({ roles, setRoles }) {
  const permissionKeys = ["content", "campaigns", "gallery", "volunteers", "donations", "documents", "settings"];
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <ModuleHeader eyebrow="Access control" title="User roles & permissions" description="A demonstration permission matrix prepared for future backend role-based access control. No authentication or real user account exists." action={<AdminButton variant="ghost" icon={Lock} onClick={() => {}}>Auth not implemented</AdminButton>} />
      <div className="mt-5"><AdminBanner /></div>
      <div className="mt-4 overflow-x-auto border border-line bg-white">
        <table className="w-full min-w-[760px]">
          <thead><tr className="border-b border-line bg-[#f7f5ef]"><th className="px-4 py-3 text-left text-[8px] font-bold uppercase tracking-[0.1em] text-slate-500">Role</th><th className="px-3 py-3 text-left text-[8px] font-bold uppercase tracking-[0.1em] text-slate-500">Scope</th>{permissionKeys.map((key) => <th key={key} className="px-2 py-3 text-left text-[8px] font-bold uppercase tracking-[0.08em] text-slate-500">{key}</th>)}</tr></thead>
          <tbody>
            {roles.map((role) => (
              <tr key={role.id} className="border-b border-line last:border-0">
                <td className="px-4 py-3"><p className="text-[10px] font-semibold text-navy">{role.role}</p><p className="text-[8px] text-slate-400">{role.users} demo user{role.users === 1 ? "" : "s"}</p></td>
                <td className="px-3 py-3 text-[9px] text-slate-500">{role.scope}</td>
                {permissionKeys.map((key) => (
                  <td key={key} className="px-2 py-3">
                    <button type="button" onClick={() => setRoles((current) => current.map((item) => item.id === role.id ? { ...item, permissions: { ...item.permissions, [key]: !item.permissions[key] } } : item))} aria-pressed={role.permissions[key]} aria-label={`${role.role} ${key} permission`} className={`flex h-5 w-5 items-center justify-center border ${role.permissions[key] ? "border-gold-dark bg-gold text-navy" : "border-line bg-white text-transparent hover:border-gold"}`}>
                      <Check size={11} aria-hidden="true" />
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 border border-line bg-white p-4 text-[10px] leading-5 text-slate-500">
        <p className="font-semibold text-navy">Production note</p>
        <p className="mt-1">Authentication, password policy, session security, audit logs and server-side authorisation are not implemented. The public <code className="bg-slate-100 px-1">/admin</code> route is a frontend demonstration and must not be described as private or secure.</p>
      </div>
    </div>
  );
}

function SettingsModule({ settings, setSettings }) {
  const [draft, setDraft] = useState(settings);
  const [saved, setSaved] = useState(false);
  const lockedKeys = ["donationProcessing", "foreignContributions", "contactPhonePublished", "contactEmailPublished", "socialLinksPublished"];
  const save = (event) => {
    event.preventDefault();
    const sanitized = { ...draft };
    lockedKeys.forEach((key) => { sanitized[key] = false; });
    setSettings(sanitized);
    setDraft(sanitized);
    setSaved(true);
  };
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <ModuleHeader eyebrow="Configuration" title="Website settings" description="Organisational content settings and integration locks. Financial and contact-related settings cannot be activated without verified infrastructure and official information." />
      <div className="mt-5"><AdminBanner /></div>
      <form onSubmit={save} className="mt-4 grid gap-4 lg:grid-cols-12">
        <section className="border border-line bg-white p-5 lg:col-span-7">
          <h2 className="font-sans text-[13px] font-semibold text-navy">Organisation information</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              { key: "trustNameEn", label: "Trust name (English)" },
              { key: "trustNameHi", label: "Trust name (Hindi)" },
              { key: "defaultLanguage", label: "Default language", select: true },
              { key: "registrationYear", label: "Establishment year" },
              { key: "scope", label: "Geographic scope" },
            ].map((field) => (
              <div key={field.key} className={field.key === "scope" ? "sm:col-span-2" : ""}>
                <label htmlFor={`setting-${field.key}`} className="mb-1 block text-[9px] font-bold uppercase tracking-[0.1em] text-navy">{field.label}</label>
                {field.select ? (
                  <select id={`setting-${field.key}`} value={draft[field.key]} onChange={(event) => setDraft({ ...draft, [field.key]: event.target.value })} className="h-9 w-full border border-line px-2 text-[11px] text-navy focus:border-gold focus:outline-none"><option value="en">English</option><option value="hi">हिन्दी</option></select>
                ) : (
                  <input id={`setting-${field.key}`} value={draft[field.key]} onChange={(event) => setDraft({ ...draft, [field.key]: event.target.value })} className="h-9 w-full border border-line px-2.5 text-[11px] text-navy focus:border-gold focus:outline-none" />
                )}
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
            <label className="flex items-center gap-2 text-[10px] text-slate-600">
              <input type="checkbox" checked={draft.maintenanceMode} onChange={(event) => { setDraft({ ...draft, maintenanceMode: event.target.checked }); setSaved(false); }} className="h-3.5 w-3.5 accent-[#d4af37]" />
              Maintenance mode flag (public site does not read this yet)
            </label>
            <AdminButton variant="gold" type="submit" icon={Check}>Save settings</AdminButton>
          </div>
          {saved ? <p className="mt-3 border border-emerald-700/25 bg-emerald-50 px-3 py-2 text-[10px] text-emerald-800">Settings saved in this demonstration session. Integrations remain disabled.</p> : null}
        </section>
        <section className="border border-line bg-white lg:col-span-5">
          <div className="border-b border-line p-5"><h2 className="font-sans text-[13px] font-semibold text-navy">Locked integration settings</h2><p className="mt-1 text-[10px] leading-5 text-slate-500">These cannot be enabled from a frontend demo.</p></div>
          <div className="divide-y divide-line">
            {[
              { key: "donationProcessing", label: "Live donation processing", note: "Requires payment gateway, verified account, security review and official receipts." },
              { key: "foreignContributions", label: "Foreign contributions", note: "Requires FCRA registration or prior permission. Do not enable otherwise." },
              { key: "contactPhonePublished", label: "Publish contact telephone", note: "Requires an official verified number from the Trust." },
              { key: "contactEmailPublished", label: "Publish contact email", note: "Requires an official verified email address." },
              { key: "socialLinksPublished", label: "Publish social profiles", note: "Requires verified official accounts only." },
            ].map((item) => (
              <div key={item.key} className="flex items-start gap-3 p-4">
                <Lock size={13} className="mt-0.5 shrink-0 text-slate-400" />
                <div className="flex-1"><p className="text-[10px] font-medium text-navy">{item.label}</p><p className="mt-0.5 text-[9px] leading-4 text-slate-400">{item.note}</p></div>
                <input type="checkbox" checked={false} disabled aria-label={`${item.label} locked`} className="mt-0.5 h-3.5 w-3.5 opacity-40" />
              </div>
            ))}
          </div>
        </section>
      </form>
    </div>
  );
}

export default function AdminApp() {
  const [active, setActive] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [pages, setPages] = useState(seedPages);
  const [services, setServices] = useState(seedServices);
  const [campaigns, setCampaigns] = useState(seedCampaigns);
  const [gallery, setGallery] = useState(seedGallery);
  const [documents, setDocuments] = useState(seedDocuments);
  const [trustees, setTrustees] = useState(seedTrustees);
  const [roles, setRoles] = useState(userRoles);
  const [settings, setSettings] = useState(seedSettings);
  const [seo, setSeo] = useState(seedSeo);
  const [volunteers, setVolunteers] = useState(() => [...readLocalVolunteers(), ...seedVolunteers]);
  const [enquiries, setEnquiries] = useState(() => [...readLocalEnquiries(), ...seedEnquiries]);
  const [donations, setDonations] = useState(() => [...readLocalDonationIntents()]);
  const [donationsLoading, setDonationsLoading] = useState(true);
  const [editor, setEditor] = useState(null);
  const [detail, setDetail] = useState(null);
  const [toast, setToast] = useState("");

  const activeModule = allModules.find((module) => module.id === active) || allModules[0];

  const loadDonations = async (showToast = false) => {
    setDonationsLoading(true);
    try {
      const res = await api.listDonations();
      const liveRows = Array.isArray(res?.donations) ? res.donations : [];
      setDonations([...liveRows, ...readLocalDonationIntents()]);
      if (showToast) setToast(`Loaded ${liveRows.length} live donation record(s) from database.`);
    } catch {
      setDonations([...readLocalDonationIntents(), ...seedDonations]);
      if (showToast) setToast("Database unreachable; showing local records.");
    } finally {
      setDonationsLoading(false);
    }
  };

  useEffect(() => {
    loadDonations(false);
  }, []);

  useEffect(() => {
    document.title = `${activeModule.label} | Trust Administration — Demo`;
    return () => {};
  }, [activeModule.label]);

  useEffect(() => {
    if (!sidebarOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [sidebarOpen]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const goto = (target) => {
    setActive(target);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openEditor = (module, item) => {
    const schema = editorSchemas[module];
    const source = item || schema.defaults;
    const values = {};
    schema.fields.forEach((field) => { const value = fieldValue(source, field.key); values[field.key] = value ?? field.options?.[0] ?? ""; });
    setEditor({ module, item, values });
  };

  const saveEditor = () => {
    if (!editor) return;
    const schema = editorSchemas[editor.module];
    const missing = schema.fields.find((field) => field.required && !String(editor.values[field.key] || "").trim());
    if (missing) {
      setToast(`Please complete: ${missing.label}`);
      return;
    }
    let record = editor.item ? JSON.parse(JSON.stringify(editor.item)) : JSON.parse(JSON.stringify(schema.defaults));
    schema.fields.forEach((field) => { record = applyPath(record, field.key, editor.values[field.key]); });
    record.id = editor.item?.id || `${editor.module}-${Date.now()}`;
    record.updated = today();
    const setters = { pages: setPages, services: setServices, campaigns: setCampaigns, gallery: setGallery, documents: setDocuments, trustees: setTrustees };
    const setter = setters[editor.module];
    if (!setter) return;
    if (editor.item) setter((current) => current.map((entry) => entry.id === record.id ? record : entry));
    else setter((current) => [record, ...current]);
    setEditor(null);
    setToast(editor.item ? "Record updated in this demo session." : "Record added in this demo session.");
  };

  const deleteRecord = async (module, id) => {
    const setters = { pages: setPages, services: setServices, campaigns: setCampaigns, gallery: setGallery, documents: setDocuments, trustees: setTrustees, volunteers: setVolunteers, enquiries: setEnquiries, donations: setDonations };
    if (!window.confirm("Delete this record? This cannot be undone.")) return;
    if (module === "donations") {
      const target = donations.find((d) => d.id === id);
      if (target?.source === "razorpay") {
        try {
          await api.deleteDonation(id);
        } catch {
          setToast("Failed to delete donation from database.");
          return;
        }
      }
    }
    setters[module]?.((current) => current.filter((entry) => entry.id !== id));
    setToast("Record deleted.");
  };

  const togglePageStatus = (id) => {
    setPages((current) => current.map((page) => page.id === id ? { ...page, status: page.status === "published" ? "draft" : "published", updated: today() } : page));
    setToast("Page publication status changed in this demo.");
  };

  const setModuleStatus = async (module, setter, id, values) => {
    if (module === "donations" && values?.status) {
      const target = donations.find((d) => d.id === id);
      if (target?.source === "razorpay") {
        try {
          await api.updateDonationStatus(id, values.status);
        } catch {
          setToast("Failed to update status in database.");
          return;
        }
      }
    }
    setter((current) => current.map((entry) => entry.id === id ? { ...entry, ...values, updated: today() } : entry));
    setToast("Status updated.");
  };

  const pageActions = (row) => (
    <div className="flex items-center justify-end gap-1">
      <IconButton label="Edit page" icon={Pencil} onClick={() => openEditor("pages", row)} />
      <IconButton label={row.status === "published" ? "Unpublish page" : "Publish page"} icon={row.status === "published" ? EyeOffIcon : EyeIcon} onClick={() => togglePageStatus(row.id)} />
      <IconButton label="Delete page" icon={Trash2} danger onClick={() => deleteRecord("pages", row.id)} />
    </div>
  );

  const renderModule = () => {
    if (active === "overview") {
      return <Dashboard data={{ pages, services, campaigns, gallery, documents, trustees, roles, volunteers, enquiries, donations }} goto={goto} />;
    }
    if (active === "pages") {
      return (
        <TableModule
          eyebrow="Website pages"
          title="Pages & publishing"
          description="Create, edit, publish and unpublish demonstration page records. These records do not control the public React routes until a backend CMS is connected."
          action={<AdminButton variant="gold" icon={Plus} onClick={() => openEditor("pages")}>Add page</AdminButton>}
          rows={pages}
          searchFields={["title.en", "title.hi", "route", "status"]}
          filters={["published", "draft"]}
          notice={false}
          columns={[
            { label: "Page", render: (row) => <div><p className="text-[11px] font-semibold text-navy">{row.title.en}</p><p className="text-[9px] text-slate-400">{row.route}</p></div> },
            { label: "Hindi title", render: (row) => <span className="font-hi text-[11px] text-slate-600">{row.title.hi}</span> },
            { label: "Status", render: (row) => <Status>{row.status}</Status> },
            { label: "Updated", render: (row) => <span className="text-[9px] text-slate-400">{row.updated}</span> },
            { label: "Actions", render: pageActions },
          ]}
        />
      );
    }
    if (active === "pages-en") return <ContentEditorModule language="en" pages={pages} setPages={setPages} />;
    if (active === "pages-hi") return <ContentEditorModule language="hi" pages={pages} setPages={setPages} />;
    if (active === "services") {
      return (
        <TableModule
          eyebrow="Service categories"
          title="Seven service areas"
          description="Maintain service category titles and publication state. Objectives are read from the Trust Deed content model and must not be invented."
          action={<AdminButton variant="gold" icon={Plus} onClick={() => openEditor("services")}>Add service</AdminButton>}
          rows={services}
          searchFields={["title.en", "title.hi", "slug", "status"]}
          filters={["published", "draft"]}
          columns={[
            { label: "Service", render: (row) => <div className="flex items-center gap-2"><img src={row.image} alt="" className="h-8 w-10 object-cover" /><div><p className="text-[10px] font-semibold text-navy">{row.title.en}</p><p className="font-hi text-[9px] text-slate-400">{row.title.hi}</p></div></div> },
            { label: "Objectives", render: (row) => <span className="font-semibold text-navy">{row.objectives}</span> },
            { label: "Slug", render: (row) => <code className="text-[9px] text-slate-500">{row.slug}</code> },
            { label: "Status", render: (row) => <Status>{row.status}</Status> },
            { label: "Actions", render: (row) => <div className="flex justify-end gap-1"><IconButton label="Edit service" icon={Pencil} onClick={() => openEditor("services", row)} /><IconButton label="Change status" icon={Layers3} onClick={() => setModuleStatus("services", setServices, row.id, { status: row.status === "published" ? "draft" : "published" })} /><IconButton label="Delete service" icon={Trash2} danger onClick={() => deleteRecord("services", row.id)} /></div> },
          ]}
        />
      );
    }
    if (active === "campaigns") {
      return (
        <TableModule
          eyebrow="Activities & campaigns"
          title="Campaign management"
          description="Work with planning previews. Do not mark anything completed unless it has actually been delivered and verified."
          action={<AdminButton variant="gold" icon={Plus} onClick={() => openEditor("campaigns")}>New campaign</AdminButton>}
          rows={campaigns}
          searchFields={["title.en", "title.hi", "category.en", "location.en", "status"]}
          filters={["planned", "draft", "completed"]}
          columns={[
            { label: "Campaign", render: (row) => <div className="flex items-center gap-2"><img src={row.image} alt="" className="h-8 w-10 object-cover" /><div><p className="text-[10px] font-semibold text-navy">{row.title.en}</p><p className="text-[8px] text-slate-400">{row.category.en}</p></div></div> },
            { label: "Date", render: (row) => <span className="text-[9px] text-slate-500">{row.date.en}</span> },
            { label: "Location", render: (row) => <span className="text-[9px] text-slate-500">{row.location.en}</span> },
            { label: "Status", render: (row) => <Status>{row.status}</Status> },
            { label: "Actions", render: (row) => <div className="flex justify-end gap-1"><IconButton label="Edit campaign" icon={Pencil} onClick={() => openEditor("campaigns", row)} /><IconButton label="View record" icon={EyeIcon} onClick={() => setDetail({ title: row.title.en, record: row })} /><IconButton label="Delete campaign" icon={Trash2} danger onClick={() => deleteRecord("campaigns", row.id)} /></div> },
          ]}
        />
      );
    }
    if (active === "gallery") {
      return (
        <div className="p-4 sm:p-6 lg:p-8">
          <ModuleHeader eyebrow="Media library" title="Gallery management" description="Organise illustrative images and local asset paths. File upload, image optimisation and alt-text review are not production-ready." action={<AdminButton variant="gold" icon={Plus} onClick={() => openEditor("gallery")}>Add image record</AdminButton>} />
          <div className="mt-5"><AdminBanner /></div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {gallery.map((item) => (
              <div key={item.id} className="border border-line bg-white">
                <img src={item.src} alt={item.alt || ""} className="aspect-[16/10] w-full object-cover" loading="lazy" />
                <div className="p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div><p className="text-[10px] font-semibold text-navy">{item.title.en}</p><p className="font-hi text-[9px] text-slate-400">{item.title.hi}</p></div>
                    <Status>{item.category}</Status>
                  </div>
                  <p className="mt-2 break-all bg-[#f7f5ef] px-2 py-1 text-[8px] text-slate-400">{item.src}</p>
                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="text-[8px] text-slate-400">{item.featured ? "Gallery feature" : "Not featured"}</span>
                    <div className="flex gap-1">
                      <IconButton label="Edit image record" icon={Pencil} onClick={() => openEditor("gallery", item)} />
                      <IconButton label="Toggle feature" icon={Images} active={item.featured} onClick={() => setGallery((current) => current.map((entry) => entry.id === item.id ? { ...entry, featured: !entry.featured } : entry))} />
                      <IconButton label="Delete image record" icon={Trash2} danger onClick={() => deleteRecord("gallery", item.id)} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 border border-dashed border-gold-dark/40 bg-gold/[0.04] px-4 py-3 text-[9px] leading-4 text-gold-dark">
            <Upload size={12} className="mr-1 inline" /> A production upload component belongs behind authenticated server-side storage. This screen allows local asset paths only.
          </div>
        </div>
      );
    }
    if (active === "volunteers") {
      return (
        <TableModule
          eyebrow="Community"
          title="Volunteer enquiries"
          description="Review demonstration and locally saved volunteer registrations. Browser-only submissions have not been delivered to the Trust."
          action={<AdminButton variant="ghost" icon={RefreshCw} onClick={() => window.location.reload()}>Refresh session</AdminButton>}
          rows={volunteers}
          searchFields={["name", "email", "city", "state", "interests", "status", "source"]}
          filters={["New", "Reviewing", "Archived"]}
          notice
          columns={[
            { label: "Volunteer", render: (row) => <div><p className="text-[10px] font-semibold text-navy">{row.name}</p><p className="text-[8px] text-slate-400">{row.email}</p>{row.source === "browser-demo" ? <Status>Local demo</Status> : null}</div> },
            { label: "Location", render: (row) => <span className="text-[9px] text-slate-500">{row.city}, {row.state}</span> },
            { label: "Interests", render: (row) => <span className="line-clamp-2 block max-w-[180px] text-[9px] text-slate-500">{row.interests}</span> },
            { label: "Availability", render: (row) => <span className="text-[9px] text-slate-500">{row.availability}</span> },
            { label: "Status", render: (row) => <select value={row.status} onChange={(event) => setModuleStatus("volunteers", setVolunteers, row.id, { status: event.target.value })} className="h-7 border border-line bg-white px-1 text-[9px] text-navy"><option>New</option><option>Reviewing</option><option>Archived</option></select> },
            { label: "Actions", render: (row) => <div className="flex justify-end gap-1"><IconButton label="View volunteer" icon={EyeIcon} onClick={() => setDetail({ title: row.name, record: row })} /><IconButton label="Delete volunteer record" icon={Trash2} danger onClick={() => deleteRecord("volunteers", row.id)} /></div> },
          ]}
        />
      );
    }
    if (active === "donations") {
      const liveDonations = donations.filter((row) => row.source === "razorpay");
      const totalAmount = liveDonations.reduce((sum, row) => sum + Number(row.amount || 0), 0);
      const receiptsMailed = liveDonations.filter((row) => row.receiptEmailSent).length;
      return (
        <div>
          <div className="border-b border-line bg-white px-4 pb-4 pt-5 sm:px-6 lg:px-8">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="border border-line bg-[#f7f5ef] p-3">
                <p className="text-[8px] font-bold uppercase tracking-[0.1em] text-slate-400">Verified Razorpay Donations</p>
                <p className="mt-1 font-sans text-xl font-semibold text-navy">{donationsLoading ? "…" : liveDonations.length}</p>
                <p className="text-[8px] text-slate-400">Stored in MongoDB</p>
              </div>
              <div className="border border-line bg-[#f7f5ef] p-3">
                <p className="text-[8px] font-bold uppercase tracking-[0.1em] text-slate-400">Total Amount Received</p>
                <p className="mt-1 font-sans text-xl font-semibold text-navy">₹{totalAmount.toLocaleString("en-IN")}</p>
                <p className="text-[8px] text-slate-400">Minimum ₹11 accepted</p>
              </div>
              <div className="border border-line bg-[#f7f5ef] p-3">
                <p className="text-[8px] font-bold uppercase tracking-[0.1em] text-slate-400">Receipt Emails Sent (₹10,000+)</p>
                <p className="mt-1 font-sans text-xl font-semibold text-navy">{receiptsMailed}</p>
                <p className="text-[8px] text-slate-400">Auto-emailed only for ₹10k+</p>
              </div>
            </div>
          </div>
          <TableModule
            eyebrow="Financial governance · Live MongoDB Ledger"
            title="Donation records"
            description="All verified Razorpay transactions saved in MongoDB with Transaction ID, donor contact details, purpose, amount and ₹10,000+ receipt email status."
            action={<AdminButton variant="ghost" icon={RefreshCw} onClick={() => loadDonations(true)}>Refresh DB</AdminButton>}
            rows={donations}
            searchFields={["donor", "donorName", "email", "phone", "transactionId", "razorpayOrderId", "receiptNumber", "purpose", "status"]}
            filters={["Paid", "Verified", "Demo intent"]}
            notice={false}
            columns={[
              {
                label: "Donor",
                render: (row) => (
                  <div>
                    <p className="text-[10px] font-semibold text-navy">{row.donorName || row.donor}</p>
                    <p className="text-[8px] text-slate-400">{row.email || "—"} {row.phone ? `· ${row.phone}` : ""}</p>
                    <p className="text-[8px] text-slate-400">{row.city ? `${row.city} · ` : ""}{row.date}</p>
                  </div>
                ),
              },
              {
                label: "Transaction & Receipt",
                render: (row) => (
                  <div>
                    <p className="font-mono text-[9px] font-semibold text-navy">{row.transactionId || "—"}</p>
                    <p className="font-mono text-[8px] text-slate-400">{row.receiptNumber || row.razorpayOrderId || "Demo"}</p>
                  </div>
                ),
              },
              { label: "Purpose", render: (row) => <span className="text-[9px] text-slate-500">{row.purpose}</span> },
              { label: "Amount", render: (row) => <span className="font-semibold text-navy">₹{Number(row.amount).toLocaleString("en-IN")}</span> },
              {
                label: "Receipt Email",
                render: (row) =>
                  row.source !== "razorpay" ? (
                    <span className="text-[9px] text-slate-400">—</span>
                  ) : row.receiptEmailSent ? (
                    <span className="inline-flex border border-emerald-700/25 bg-emerald-50 px-2 py-0.5 text-[8.5px] font-bold uppercase text-emerald-800">Emailed</span>
                  ) : row.receiptEligible ? (
                    <span className="inline-flex border border-amber-700/25 bg-amber-50 px-2 py-0.5 text-[8.5px] font-bold uppercase text-amber-800">Email pending</span>
                  ) : (
                    <span className="text-[8.5px] text-slate-400">Not mailed (&lt; ₹10k)</span>
                  ),
              },
              { label: "Status", render: (row) => <Status>{row.status}</Status> },
              { label: "Actions", render: (row) => <div className="flex justify-end gap-1"><IconButton label="View donation details" icon={EyeIcon} onClick={() => setDetail({ title: `Donation · ${row.transactionId || row.donor}`, record: row })} /><IconButton label="Mark verified" icon={Check} onClick={() => setModuleStatus("donations", setDonations, row.id, { status: "Verified" })} /><IconButton label="Delete record" icon={Trash2} danger onClick={() => deleteRecord("donations", row.id)} /></div> },
            ]}
          />
        </div>
      );
    }
    if (active === "documents") {
      return (
        <TableModule
          eyebrow="Governance"
          title="Document management"
          description="Manage document metadata and publication state. The actual Trust Deed must remain unpublished until its public copy is approved."
          action={<AdminButton variant="gold" icon={Plus} onClick={() => openEditor("documents")}>Add document record</AdminButton>}
          rows={documents}
          searchFields={["title.en", "title.hi", "status", "type"]}
          filters={["available", "pending", "restricted"]}
          notice
          columns={[
            { label: "Document", render: (row) => <div><p className="text-[10px] font-semibold text-navy">{row.title.en}</p><p className="font-hi text-[8px] text-slate-400">{row.title.hi}</p></div> },
            { label: "Type", render: (row) => <Status>{row.type}</Status> },
            { label: "File path", render: (row) => <span className="block max-w-[170px] truncate text-[8px] text-slate-400">{row.file || "No file attached"}</span> },
            { label: "Status", render: (row) => <Status>{row.status}</Status> },
            { label: "Actions", render: (row) => <div className="flex justify-end gap-1"><IconButton label="Edit document metadata" icon={Pencil} onClick={() => openEditor("documents", row)} /><IconButton label="Toggle availability" icon={FileArchive} onClick={() => setModuleStatus("documents", setDocuments, row.id, { status: row.status === "available" ? "pending" : "available" })} /><IconButton label="Delete document record" icon={Trash2} danger onClick={() => deleteRecord("documents", row.id)} /></div> },
          ]}
        />
      );
    }
    if (active === "trustees") {
      return (
        <div className="p-4 sm:p-6 lg:p-8">
          <ModuleHeader eyebrow="Governance" title="Trustee management" description="Update approved names, roles and biographies. Do not invent qualifications or photographs. The board list is provided by the Trust Deed." action={<AdminButton variant="gold" icon={Plus} onClick={() => openEditor("trustees")}>Add trustee record</AdminButton>} />
          <div className="mt-5"><AdminBanner /></div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {trustees.map((trustee) => (
              <article key={trustee.id} className="border border-line bg-white p-4">
                <div className="flex items-start justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-navy font-display text-sm text-gold-soft">{trustee.name.en.split(" ").map((part) => part[0]).slice(0, 2).join("")}</span>
                  <Status>{trustee.published ? "published" : "draft"}</Status>
                </div>
                <h2 className="mt-3 text-[11px] font-semibold text-navy">{trustee.name.en}</h2>
                <p className="font-hi text-[9px] text-slate-500">{trustee.name.hi}</p>
                <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.08em] text-gold-dark">{trustee.roleKey}</p>
                <p className="mt-2 line-clamp-2 text-[9px] leading-4 text-slate-400">{trustee.bio || "No approved biography supplied."}</p>
                <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5">
                  <span className="text-[8px] text-slate-400">{trustee.photo ? "Local photo path set" : "No photo"}</span>
                  <div className="flex gap-1"><IconButton label="Edit trustee" icon={Pencil} onClick={() => openEditor("trustees", trustee)} /><IconButton label="Toggle publication" icon={EyeIcon} onClick={() => setModuleStatus("trustees", setTrustees, trustee.id, { published: !trustee.published })} /><IconButton label="Delete trustee record" icon={Trash2} danger onClick={() => deleteRecord("trustees", trustee.id)} /></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      );
    }
    if (active === "enquiries") {
      return (
        <TableModule
          eyebrow="Community"
          title="Contact enquiries"
          description="Review demonstration enquiries and locally saved browser submissions. No email has been delivered to the Trust."
          rows={enquiries}
          searchFields={["name", "email", "subject", "message", "status", "source"]}
          filters={["New", "Reviewing", "Resolved", "Archived"]}
          notice
          columns={[
            { label: "From", render: (row) => <div><p className="text-[10px] font-semibold text-navy">{row.name}</p><p className="text-[8px] text-slate-400">{row.email}</p>{row.source === "browser-demo" ? <Status>Local demo</Status> : null}</div> },
            { label: "Subject", render: (row) => <span className="text-[9px] text-slate-500">{row.subject}</span> },
            { label: "Received", render: (row) => <span className="text-[9px] text-slate-400">{row.date}</span> },
            { label: "Status", render: (row) => <select value={row.status} onChange={(event) => setModuleStatus("enquiries", setEnquiries, row.id, { status: event.target.value })} className="h-7 border border-line bg-white px-1 text-[9px] text-navy"><option>New</option><option>Reviewing</option><option>Resolved</option><option>Archived</option></select> },
            { label: "Actions", render: (row) => <div className="flex justify-end gap-1"><IconButton label="Read enquiry" icon={EyeIcon} onClick={() => setDetail({ title: row.subject, record: row })} /><IconButton label="Delete enquiry" icon={Trash2} danger onClick={() => deleteRecord("enquiries", row.id)} /></div> },
          ]}
        />
      );
    }
    if (active === "seo") return <SeoModule seo={seo} setSeo={setSeo} />;
    if (active === "roles") return <RolesModule roles={roles} setRoles={setRoles} />;
    if (active === "settings") return <SettingsModule settings={settings} setSettings={setSettings} />;
    return null;
  };

  return (
    <div className="min-h-screen bg-[#f4f2ec] font-sans">
      <a href="#admin-main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[220] focus:bg-gold focus:px-4 focus:py-2.5 focus:text-[11px] focus:font-bold focus:text-navy">
        Skip to administration content
      </a>
      <div className="flex min-h-screen">
        <AnimatePresence>
          {sidebarOpen ? (
            <motion.button key="overlay" type="button" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSidebarOpen(false)} className="fixed inset-0 z-[90] bg-navy-deep/60 lg:hidden" aria-label="Close admin menu" />
          ) : null}
        </AnimatePresence>
        <aside className={`fixed inset-y-0 left-0 z-[100] flex w-[250px] shrink-0 transform flex-col bg-navy text-ivory transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex items-center justify-between border-b border-ivory/12 px-4 py-4">
            <Brand dark compact linked={false} />
            <button type="button" onClick={() => setSidebarOpen(false)} className="flex h-8 w-8 items-center justify-center border border-ivory/20 text-ivory/70 lg:hidden" aria-label="Close sidebar"><X size={15} /></button>
          </div>
          <div className="border-b border-ivory/12 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-gold">Trust Administration</p>
            </div>
            <div className="mt-2 flex items-center justify-between border border-amber-300/20 bg-amber-200/5 px-2 py-1.5 text-[8px] text-amber-100/60"><span>DEMO WORKSPACE</span><Lock size={10} /></div>
          </div>
          <nav className="flex-1 overflow-y-auto px-2.5 py-3" aria-label="Admin modules">
            {navGroups.map((group) => (
              <div key={group.label} className="mb-3">
                <p className="px-2 pb-1 pt-1 text-[7px] font-bold uppercase tracking-[0.18em] text-ivory/30">{group.label}</p>
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => goto(item.id)}
                        aria-label={
                          item.id === "enquiries" || item.id === "volunteers"
                            ? `${item.label} (${item.id === "enquiries" ? enquiries.filter((row) => row.status === "New").length : volunteers.filter((row) => row.status === "New").length} new)`
                            : item.label
                        }
                        aria-current={active === item.id ? "page" : undefined}
                        className={`admin-nav-item ${active === item.id ? "active" : ""}`}
                      >
                        <Icon size={14} strokeWidth={1.7} aria-hidden="true" />
                        <span className="flex-1">{item.label}</span>
                        {item.id === "enquiries" || item.id === "volunteers" ? <span aria-hidden="true" className="border border-gold/30 px-1 text-[7px] text-gold">{item.id === "enquiries" ? enquiries.filter((row) => row.status === "New").length : volunteers.filter((row) => row.status === "New").length}</span> : null}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
          <div className="border-t border-ivory/12 p-3">
            <Link href="/" className="flex items-center justify-between border border-ivory/15 px-2.5 py-2 text-[9px] text-ivory/60 transition hover:border-gold/40 hover:text-gold"><span className="flex items-center gap-1.5"><ArrowLeft size={11} /> Back to website</span><ExternalLink size={11} /></Link>
            <div className="mt-3 flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/30 text-gold"><LogIn size={12} /></span>
              <div className="flex-1"><p className="text-[9px] font-semibold text-ivory/80">Demo administrator</p><p className="text-[7px] text-ivory/35">No authentication</p></div>
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-3 border-b border-line bg-white px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setSidebarOpen(true)} className="flex h-8 w-8 items-center justify-center border border-line text-navy lg:hidden" aria-label="Open admin menu"><Menu size={16} /></button>
              <div className="flex items-center gap-2 text-[10px] text-slate-400"><span className="hidden sm:inline">Administration</span><ChevronRight size={11} className="hidden sm:inline" /><span className="font-semibold text-navy">{activeModule.label}</span></div>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden border border-amber-700/20 bg-amber-50 px-2 py-1 text-[8px] font-bold uppercase tracking-[0.08em] text-amber-800 sm:inline">Demonstration mode</span>
              <Link href="/" className="inline-flex items-center gap-1 text-[9px] font-semibold text-navy hover:text-maroon">View website <ArrowUpRight size={11} /></Link>
            </div>
          </header>

          <main id="admin-main" className="min-w-0 flex-1">{renderModule()}</main>
          <footer className="border-t border-line bg-white px-4 py-3 text-[8px] text-slate-400 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-1 sm:flex-row">
              <span>Maa Shiva Sewa Sansthan Trust · Administrative demo interface</span>
              <span>No production authentication, database or payment service connected.</span>
            </div>
          </footer>
        </div>
      </div>

      {editor ? (
        <EditorModal
          module={editor.module}
          item={editor.item}
          values={editor.values}
          setValues={(values) => setEditor({ ...editor, values })}
          onClose={() => setEditor(null)}
          onSave={saveEditor}
        />
      ) : null}
      {detail ? <RecordModal title={detail.title} record={detail.record} onClose={() => setDetail(null)} /> : null}
      <AnimatePresence>
        {toast ? (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="fixed bottom-5 left-1/2 z-[200] flex -translate-x-1/2 items-center gap-2 border border-gold/40 bg-navy px-4 py-2.5 text-[10px] font-medium text-ivory shadow-xl">
            <Check size={13} className="text-gold" /> {toast}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function EyeIcon(props) {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon(props) {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" />
      <path d="M9.9 5.2A9.8 9.8 0 0 1 12 5c6.5 0 10 7 10 7a16 16 0 0 1-3 4M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7a10 10 0 0 0 4-.8" />
    </svg>
  );
}
