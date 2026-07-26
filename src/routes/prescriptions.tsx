import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, Upload } from "lucide-react";
import { AppBar, Screen } from "@/components/app-bar";
import { TabBar } from "@/components/tab-bar";
import { PrescriptionFileArt } from "@/components/illustrations";

export const Route = createFileRoute("/prescriptions")({
  head: () => ({
    meta: [
      { title: "Prescriptions — MediOrder" },
      { name: "description", content: "Your uploaded prescriptions and quick upload shortcut." },
      { property: "og:title", content: "Prescriptions — MediOrder" },
      {
        property: "og:description",
        content: "Your uploaded prescriptions and quick upload shortcut.",
      },
    ],
  }),
  component: PrescriptionsScreen,
});

function PrescriptionsScreen() {
  return (
    <>
      <AppBar title="Prescriptions" left="none" showCart />
      <Screen className="flex flex-col items-center justify-center gap-4 text-center">
        <PrescriptionFileArt className="size-20 text-primary-400" />
        <p className="font-display text-[17px] font-semibold text-text">No prescriptions yet</p>
        <p className="text-[13px] text-text-muted">
          Upload a prescription to let pharmacies verify your order.
        </p>
        <Link
          to="/prescription"
          className="press flex h-11 items-center gap-2 rounded-btn bg-primary-900 px-5 text-[15px] font-semibold text-white"
        >
          <Upload size={18} strokeWidth={1.75} /> Upload prescription
        </Link>
        <Link
          to="/medicines"
          className="press flex h-11 w-full items-center gap-2 rounded-card border border-border bg-surface px-4 text-[15px] font-medium text-text"
        >
          Browse medicines
          <ChevronRight size={18} strokeWidth={1.75} className="ml-auto text-text-muted" />
        </Link>
      </Screen>
      <TabBar />
    </>
  );
}
