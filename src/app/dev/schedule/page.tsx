import { notFound } from "next/navigation";
import ScheduleView from "@/components/dev/ScheduleView";

/**
 * Development-only inspection page for the daily challenge schedule.
 *
 * The route is not compiled out: it appears in the production route table and
 * is prerendered as a 404 because DEV_TOOLS is unset at build time. Set
 * DEV_TOOLS=1 in .env.local, never in a deployed build — the page lists the
 * upcoming days' locations, which is exactly what a player should not see in
 * advance.
 */
export default function DevSchedulePage() {
  if (process.env.DEV_TOOLS !== "1") notFound();
  return <ScheduleView />;
}
