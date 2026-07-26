import { MapPin, ChevronDown, User, Check } from "lucide-react";
import { useState } from "react";
import { familyProfiles } from "@/data/mock";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function ProfilePill() {
  const [active, setActive] = useState(familyProfiles[0].id);
  const [open, setOpen] = useState(false);
  const current = familyProfiles.find((p) => p.id === active)!;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          className="press gradient-profile flex h-14 w-full items-center gap-3 rounded-full px-4 text-left"
        >
          <span className="flex size-9 items-center justify-center rounded-full border border-white/70 text-white">
            <User size={18} strokeWidth={1.75} />
          </span>
          <span className="flex-1 font-display text-[16px] font-semibold text-white">
            {current.name}
          </span>
          <ChevronDown size={20} strokeWidth={1.75} className="text-white" />
        </button>
      </SheetTrigger>
      <SheetContent side="bottom" className="rounded-t-[24px] border-border bg-surface">
        <SheetHeader>
          <SheetTitle className="font-display text-[17px] text-text">Switch profile</SheetTitle>
        </SheetHeader>
        <div className="space-y-2 px-4 pb-6">
          {familyProfiles.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setActive(p.id);
                setOpen(false);
              }}
              className="press flex h-14 w-full items-center gap-3 rounded-card border border-border bg-surface px-4"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-primary-50 text-primary-400">
                <User size={20} strokeWidth={1.75} />
              </span>
              <span className="flex-1 text-left text-[15px] font-medium text-text">{p.name}</span>
              {p.id === active && <Check size={20} className="text-primary-900" />}
            </button>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function LocationCard() {
  return (
    <div
      className="flex h-14 items-center gap-3 rounded-card border border-border bg-surface px-4"
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      <MapPin size={20} strokeWidth={1.75} className="text-primary-900" />
      <span className="flex-1 text-[14px] font-medium text-text">Indra Vihar</span>
      <span className="flex items-center gap-1 text-[13px] font-medium text-primary-700 tabular">
        Live 9719
        <ChevronDown size={16} strokeWidth={1.75} />
      </span>
    </div>
  );
}
