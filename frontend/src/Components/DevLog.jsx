import { Terminal } from "lucide-react";

export default function DevLog() {
  return (
    <div className="flex items-center gap-0.4">
      <p className="bg-purple-500 rounded-xs text-xl">
        <Terminal  />
      </p>
      DevLog
    </div>
  );
}
