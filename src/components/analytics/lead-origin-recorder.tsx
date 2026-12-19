"use client";

import { useEffect } from "react";
import { rememberLanding } from "@/lib/lead-origin";

/** Notes the first page of the visit, in memory only. Mounted once in the root body. */
export function LeadOriginRecorder() {
  useEffect(rememberLanding, []);
  return null;
}
