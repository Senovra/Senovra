import type { Metadata } from "next";
import { MaintenanceScreen } from "@/components/layout/MaintenanceScreen";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Maintenance",
  description: "Senovra is briefly offline while we update the website.",
  path: "/maintenance/",
  noIndex: true,
});

export default function MaintenancePage() {
  return <MaintenanceScreen preview />;
}