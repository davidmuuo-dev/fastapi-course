import { Terminal } from "lucide-react";

export default function DevLog(){
    return <div className="flex items-center gap-0.4 text-xs sm:text-lg">
              <p className="bg-purple-500 rounded-xs">
                <Terminal className="sm:size-7 size-3" />
              </p>
              DevLog
            </div>
}