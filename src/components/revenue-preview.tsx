import { Lock } from "lucide-react";

import { monetizationSlots } from "@/lib/monetization";

export function RevenuePreview() {
  return (
    <div className="rounded-md border bg-card p-5">
      <div className="flex items-center gap-2">
        <Lock className="h-4 w-4 text-primary" />
        <h2 className="text-base font-semibold">收入模块预留</h2>
      </div>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        以下模块已在项目中设计为开关，当前默认关闭，未来可按内容成熟度逐步开启。
      </p>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {monetizationSlots.map((slot) => (
          <div className="flex items-center justify-between rounded-md bg-muted px-3 py-2 text-sm" key={slot.key}>
            <span>{slot.title}</span>
            <span className="text-xs text-muted-foreground">{slot.enabled ? "已开启" : "未开启"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
