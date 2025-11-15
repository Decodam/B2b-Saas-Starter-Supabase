import { Asterisk } from "lucide-react";

export default function Logo({}) {
  return (
    <div className="flex w-fit items-center justify-center gap-2">
      <div className="flex items-center justify-center size-7 bg-foreground rounded-sm text-background">
        <Asterisk />
      </div>
      <span className="text-[24px] font-semibold font-serif italic">Anagon*</span>
    </div>
  );
}
