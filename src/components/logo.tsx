import { Bubbles } from "lucide-react";

export default function Logo({}) {
  return (
    <div className="flex items-center justify-center gap-2">
      <div>
        <Bubbles />
      </div>
      <span className="text-2xl font-serif italic">
      Fussor
    </span>
    </div>
  );
}
