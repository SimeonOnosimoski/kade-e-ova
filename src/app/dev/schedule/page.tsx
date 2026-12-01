import { notFound } from "next/navigation";
import ScheduleView from "@/components/dev/ScheduleView";

/**
 * Development-only inspection page for the daily challenge schedule.
 * Removed entirely from production builds.
 */
export default function DevSchedulePage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <ScheduleView />;
}
