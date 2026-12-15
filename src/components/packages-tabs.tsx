"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { UPWORK_URL } from "@/data/links";
import { servicePackages, type ServiceCategory } from "@/data/services";

const tabs: { value: ServiceCategory; label: string; detail: string }[] = [
  { value: "web", label: "Web, E-Commerce & Brand", detail: "For ambitious businesses and ideas" },
  { value: "career", label: "Executive CV & LinkedIn", detail: "For your next professional chapter" },
];

export function PackagesTabs() {
  const [activeTab, setActiveTab] = useState<ServiceCategory>("web");
  const activePackages = servicePackages.filter((item) => item.category === activeTab);

  return (
    <>
      <div className="package-tabs" role="tablist" aria-label="Choose a service category">
        {tabs.map((tab) => (
          <button
            aria-selected={activeTab === tab.value}
            className={`package-tab${activeTab === tab.value ? " active" : ""}`}
            id={`tab-${tab.value}`}
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            role="tab"
            type="button"
          >
            <span>{tab.label}</span>
            <small>{tab.detail}</small>
          </button>
        ))}
      </div>
      <div aria-labelledby={`tab-${activeTab}`} className="package-panel" id={`panel-${activeTab}`} role="tabpanel">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="package-grid"
            exit={{ opacity: 0, y: 8 }}
            initial={{ opacity: 0, y: 8 }}
            key={activeTab}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {activePackages.map((service, index) => (
              <article className={`package-card${service.featured ? " package-card-featured" : ""}`} key={service.slug}>
                <div className="package-card-topline">
                  <span>{String(index + 1).padStart(2, "0")} / {activeTab === "web" ? "Studio" : "Career practice"}</span>
                  {service.featured && <span className="package-featured-label">Signature</span>}
                </div>
                <h2 className="display">{service.title}</h2>
                <div className="package-price">{service.price}</div>
                <p className="package-description">{service.description}</p>
                <ul className="package-includes">
                  {service.includes.map((item) => (
                    <li key={item}><Check aria-hidden="true" size={14} />{item}</li>
                  ))}
                </ul>
                <div className="package-actions">
                  <Link className="button-primary" href={`/contact?package=${service.slug}`}>
                    Book this package <ArrowRight size={14} />
                  </Link>
                  <div className="package-marketplaces" aria-label={`Order ${service.title} through a marketplace`}>
                    <a href="https://fiverr.com/sohmad_expert" rel="noreferrer" target="_blank">
                      Fiverr <ArrowUpRight size={12} />
                    </a>
                    <a href={UPWORK_URL} rel="noreferrer" target="_blank">
                      Upwork <ArrowUpRight size={12} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}
