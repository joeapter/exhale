"use client";

import { useState } from "react";
import type { ItineraryDay } from "@/lib/morocco-itinerary-draft";

export default function MoroccoItinerary({ days }: { days: ItineraryDay[] }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([1]));
  const allOpen = open.size === days.length;

  function toggle(day: number) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(day)) next.delete(day);
      else next.add(day);
      return next;
    });
  }

  return (
    <div>
      <div className="flex justify-end mb-6">
        <button
          type="button"
          onClick={() => setOpen(allOpen ? new Set() : new Set(days.map((d) => d.day)))}
          className="label-sm transition-colors duration-300 hover:text-[#2B1D14]"
          style={{ color: "#8A6A55", borderBottom: "1px solid rgba(138,106,85,0.35)", paddingBottom: 2 }}
        >
          {allOpen ? "Collapse all" : "Expand all days"}
        </button>
      </div>

      <ol className="relative" style={{ borderTop: "1px solid rgba(138,63,37,0.18)" }}>
        {days.map((d) => {
          const isOpen = open.has(d.day);
          const panelId = `itinerary-day-${d.day}`;
          return (
            <li key={d.day} style={{ borderBottom: "1px solid rgba(138,63,37,0.18)" }}>
              <button
                type="button"
                onClick={() => toggle(d.day)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="w-full text-left grid grid-cols-[4.5rem_1fr_auto] md:grid-cols-[7rem_1fr_auto] items-baseline gap-4 py-7 group"
              >
                <span
                  className="serif-italic"
                  style={{ fontSize: "clamp(1.25rem, 2vw, 1.6rem)", color: "#B5643F" }}
                >
                  Day {d.day}
                </span>
                <span>
                  <span
                    className="block serif"
                    style={{
                      fontSize: "clamp(1.4rem, 2.6vw, 2.1rem)",
                      lineHeight: 1.15,
                      color: "#2B1D14",
                    }}
                  >
                    {d.title}
                  </span>
                  <span className="block label-xs mt-2" style={{ color: "#8A6A55" }}>
                    {d.location}
                  </span>
                </span>
                <span
                  aria-hidden
                  className="relative block w-4 h-4 self-center transition-transform duration-500"
                  style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
                >
                  <span className="absolute left-0 right-0 top-1/2 h-px" style={{ background: "#8A3F25" }} />
                  <span className="absolute top-0 bottom-0 left-1/2 w-px" style={{ background: "#8A3F25" }} />
                </span>
              </button>

              <div
                id={panelId}
                className="grid transition-[grid-template-rows] duration-500"
                style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <div className="pb-8 md:pl-[8rem] pl-[5.5rem] pr-8">
                    <div className="flex flex-col gap-3" style={{ maxWidth: "58ch" }}>
                      {d.paragraphs.map((p) => (
                        <p key={p} style={{ color: "#5C4636", fontSize: "1rem" }}>{p}</p>
                      ))}
                    </div>
                    {d.highlights && (
                      <div className="mt-6">
                        {d.highlightsLabel && (
                          <p className="label-xs" style={{ color: "#B5643F", marginBottom: "0.75rem" }}>
                            {d.highlightsLabel}
                          </p>
                        )}
                        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2" style={{ maxWidth: "58ch" }}>
                          {d.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex gap-3"
                              style={{ color: "#7A6352", fontSize: "0.9375rem", lineHeight: 1.6 }}
                            >
                              <span
                                aria-hidden
                                className="shrink-0 mt-[0.6em] w-1.5 h-1.5 rotate-45"
                                style={{ background: "#C99A5B" }}
                              />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {d.after && (
                      <div className="flex flex-col gap-3 mt-6" style={{ maxWidth: "58ch" }}>
                        {d.after.map((p) => (
                          <p key={p} style={{ color: "#5C4636", fontSize: "1rem" }}>{p}</p>
                        ))}
                      </div>
                    )}
                    {d.signoff && (
                      <p className="serif-italic" style={{ marginTop: "1.25rem", color: "#8A3F25", fontSize: "1.3rem" }}>
                        {d.signoff}
                      </p>
                    )}
                    {d.overnight && (
                      <p className="label-xs" style={{ marginTop: "1.25rem", color: "#A08670" }}>
                        Overnight · {d.overnight}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
