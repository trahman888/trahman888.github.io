import type { Notice } from "../lib/types";

export const notice: Notice = {
  id: "1",
  title: "Important notice",
  message:
    "Planned maintenance on May 1 — some pages may be temporarily unavailable.",
  color: "#d55c51",
  // ISO date-range when the notice should be visible (UTC)
  startDate: "2026-04-01T00:00:00Z",
  endDate: "2026-04-30T23:59:59Z",
  pinned: true,
};

