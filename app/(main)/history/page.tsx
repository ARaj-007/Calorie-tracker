import Image from "next/image";
import { MaterialIcon } from "@/components/material-icon";
import {
  getHistoryGroupsToday,
  getHistorySummaryToday,
} from "@/lib/data/food-logs";

export default function HistoryPage() {
  const s = getHistorySummaryToday();
  const historyGroups = getHistoryGroupsToday();
  return (
    <main className="mx-auto max-w-2xl px-6 pt-12">
      <div className="mb-12">
        <p className="mb-2 text-[10px] font-medium uppercase tracking-widest text-on-surface-variant">
          Today&apos;s Ledger
        </p>
        <h1 className="text-4xl font-extrabold tracking-tight text-on-surface">
          {s.dateLabel}
        </h1>
      </div>

      <div className="space-y-12">
        {historyGroups.length === 0 ? (
          <p className="rounded-3xl bg-surface-container-low p-8 text-center text-on-surface-variant">
            No meals logged today yet. Add something from the home screen.
          </p>
        ) : null}
        {historyGroups.map((group) => (
          <section
            key={`${group.label}-${group.entries[0]?.id ?? group.time}`}
          >
            <div className="mb-6 flex items-baseline justify-between">
              <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-on-surface-variant">
                {group.label}
              </h2>
              <span className="text-xs font-medium text-outline">
                {group.time}
              </span>
            </div>
            {group.layout === "grid" ? (
              <div className="grid grid-cols-2 gap-3">
                {group.entries.map((e) => (
                  <div
                    key={e.id}
                    className="flex h-32 flex-col justify-between rounded-[22px] bg-surface-container-low p-5"
                  >
                    <MaterialIcon
                      name={
                        e.name.includes("Yogurt")
                          ? "nutrition"
                          : "energy_program_saving"
                      }
                      className="text-tertiary"
                    />
                    <div>
                      <p className="text-sm font-semibold text-on-surface">
                        {e.name}
                      </p>
                      <p className="text-lg font-bold text-primary">
                        {e.kcal}{" "}
                        <span className="text-[10px] font-medium uppercase text-outline">
                          kcal
                        </span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-3xl bg-surface-container-low p-1">
                <div className="space-y-4 rounded-[22px] bg-surface-container-lowest p-5">
                  {group.entries.map((e, idx) => (
                    <div
                      key={e.id}
                      className={
                        idx > 0
                          ? "flex items-center justify-between border-t border-outline-variant/10 pt-3"
                          : "flex items-center justify-between"
                      }
                    >
                      <div className="flex items-center gap-4">
                        {e.imageUrl ? (
                          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
                            <Image
                              src={e.imageUrl}
                              alt=""
                              fill
                              className="object-cover"
                              sizes="40px"
                            />
                          </div>
                        ) : null}
                        <div>
                          <p className="text-sm font-semibold text-on-surface">
                            {e.name}
                          </p>
                          {e.detail ? (
                            <p className="text-[11px] text-on-surface-variant">
                              {e.detail}
                            </p>
                          ) : null}
                        </div>
                      </div>
                      <p className="text-sm font-bold text-primary">
                        {e.kcal}{" "}
                        <span className="text-[10px] font-medium uppercase tracking-wider text-outline">
                          kcal
                        </span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        ))}
      </div>

      <div className="mt-16 rounded-3xl border border-primary/5 bg-primary-container/30 p-8 backdrop-blur-md">
        <div className="flex items-end justify-between">
          <div>
            <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-on-primary-fixed-variant">
              Daily Total
            </p>
            <p className="text-5xl font-extrabold tracking-tighter text-primary">
              {s.dailyTotalKcal.toLocaleString()}
            </p>
          </div>
          <div className="text-right">
            <p className="mb-1 text-[10px] font-medium uppercase tracking-widest text-on-surface-variant">
              Remaining
            </p>
            <p className="text-xl font-bold text-on-surface">
              {s.remainingKcal}{" "}
              <span className="text-xs font-normal text-outline">kcal</span>
            </p>
          </div>
        </div>
        <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-surface-container-highest">
          <div
            className="h-full rounded-full bg-primary"
            style={{ width: `${s.progressPct}%` }}
          />
        </div>
      </div>
    </main>
  );
}
