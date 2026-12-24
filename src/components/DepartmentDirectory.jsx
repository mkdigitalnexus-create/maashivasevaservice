"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { useLang } from "../lib/i18n";
import { serviceDepartments } from "../data/departments";
import ServiceIcon from "./ServiceIcon";

export default function DepartmentDirectory({ className = "" }) {
  const { pick } = useLang();
  const [filter, setFilter] = useState("all");

  const activeCount = serviceDepartments.filter((d) => d.status === "active").length;
  const visible =
    filter === "all"
      ? serviceDepartments
      : serviceDepartments.filter((d) => d.status === filter);

  return (
    <div className={`border border-line bg-white ${className}`}>
      <div className="h-[3px] bg-gradient-to-r from-gold-dark via-gold to-gold-dark" />

      <div className="flex flex-col justify-between gap-4 border-b border-line bg-ivory/65 px-6 py-5 lg:flex-row lg:items-center lg:px-8">
        <div>
          <p className="eyebrow">
            {pick({
              en: "12 Service Departments · सेवा ही संकल्प · मानवता ही धर्म",
              hi: "12 मुख्य सेवा विभाग · सेवा ही संकल्प • मानवता ही धर्म",
            })}
          </p>
          <h3 className="mt-1.5 font-display text-[1.65rem] leading-tight text-navy sm:text-[2rem]">
            {pick({
              en: "12 Core Departments of Maa Shiva Sewa Sansthan Trust",
              hi: "ट्रस्ट की वेबसाइट के 12 मुख्य सेवा विभाग",
            })}
          </h3>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label={pick({ en: "Filter 12 departments", hi: "12 विभाग छाँटें" })}
        >
          {[
            { id: "all", label: { en: "All 12 Departments", hi: "सभी 12 विभाग" } },
            {
              id: "active",
              label: {
                en: `Active Seva (${activeCount})`,
                hi: `चालू सेवा (${activeCount})`,
              },
            },
            {
              id: "mandate",
              label: {
                en: `Registered Mandate (${serviceDepartments.length - activeCount})`,
                hi: `पंजीकृत उद्देश्य (${serviceDepartments.length - activeCount})`,
              },
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              aria-pressed={filter === tab.id}
              className={`border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] transition ${
                filter === tab.id
                  ? "border-navy bg-navy text-ivory"
                  : "border-line bg-white text-navy hover:border-gold"
              }`}
            >
              {pick(tab.label)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((dept) => {
          const isActive = dept.status === "active";
          return (
            <Link
              key={dept.id}
              href={`/our-work/${dept.serviceSlug}`}
              className="group flex flex-col justify-between bg-white p-5 transition hover:bg-ivory/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center border transition ${
                        isActive
                          ? "border-gold bg-navy text-gold"
                          : "border-line bg-ivory text-gold-dark group-hover:border-gold"
                      }`}
                    >
                      <ServiceIcon name={dept.icon} size={17} />
                    </span>
                    <span className="font-display text-sm font-semibold text-gold-dark">
                      {dept.number}
                    </span>
                  </div>
                  <span
                    className={`border px-2 py-0.5 text-[8.5px] font-bold uppercase tracking-[0.1em] ${
                      isActive
                        ? "border-emerald-700/25 bg-emerald-50 text-emerald-800"
                        : "border-line bg-paper text-muted"
                    }`}
                  >
                    {isActive
                      ? pick({ en: "Active Seva", hi: "चालू सेवा" })
                      : pick({ en: "Trust Object", hi: "पंजीकृत उद्देश्य" })}
                  </span>
                </div>

                <h4 className="mt-3.5 font-display text-[1.28rem] leading-snug text-navy group-hover:text-maroon">
                  {pick(dept.title)}
                </h4>
                <p className="mt-1.5 text-[0.78rem] leading-5 text-muted">
                  {pick(dept.summary)}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-end text-[9px] font-bold uppercase tracking-[0.12em] text-gold-dark group-hover:text-maroon">
                {pick({ en: "View service", hi: "सेवा देखें" })}
                <ArrowUpRight size={12} className="ml-1" aria-hidden="true" />
              </div>
            </Link>
          );
        })}
      </div>

      <div className="flex items-start gap-3 border-t border-line bg-ivory/75 px-6 py-4 text-[11px] leading-5 text-navy sm:px-8">
        <ShieldCheck size={16} className="mt-0.5 shrink-0 text-gold-dark" aria-hidden="true" />
        <p>
          {pick({
            en: "Governance Disclosure: All 12 departments reflect the Trust's registered objects. Only departments that have actively initiated field readiness are marked as Active Seva; remaining departments are displayed as registered objects and will be activated in accordance with Trust rules and permissions.",
            hi: "स्पष्ट सूचना: सभी 12 विभाग ट्रस्ट के पंजीकृत उद्देश्यों को दर्शाते हैं। केवल उन्हीं विभागों को 'चालू सेवा' के रूप में दर्शाया गया है जिनकी सेवा प्रक्रिया प्रारंभ हो चुकी है; शेष विभाग पंजीकृत उद्देश्य के रूप में हैं और लागू नियमों व अनुमतियों के अनुसार संचालित किए जाएँगे।",
          })}
        </p>
      </div>
    </div>
  );
}
