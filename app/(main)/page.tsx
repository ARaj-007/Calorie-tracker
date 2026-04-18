import Image from "next/image";
import Link from "next/link";
import { MaterialIcon } from "@/components/material-icon";
import { dashboardGoals, dashboardRecent } from "@/lib/mock-data";

export default function DashboardPage() {
  const g = dashboardGoals;
  return (
    <main className="mx-auto max-w-7xl px-6 pt-24 md:pt-32">
      <section className="mb-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="flex-1">
            <span className="mb-2 block font-label text-sm uppercase tracking-[0.2em] text-on-surface-variant">
              Today&apos;s Remaining
            </span>
            <div className="flex items-baseline gap-4">
              <h2 className="text-8xl font-extrabold tracking-tighter text-primary md:text-9xl">
                {g.remainingKcal.toLocaleString()}
              </h2>
              <span className="text-2xl font-light text-on-surface-variant">
                kcal
              </span>
            </div>
          </div>
          <div className="hero-gradient w-full rounded-full bg-surface-container-low p-6 md:w-72">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-on-primary-container">
                Daily Goal
              </span>
              <span className="text-sm font-bold text-primary">
                {g.dailyGoalKcal.toLocaleString()}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-surface-container-highest">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${g.consumedFraction * 100}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mb-20">
        <div className="group relative">
          <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-r from-primary-fixed-dim to-surface-container-highest opacity-25 blur transition duration-1000 group-focus-within:opacity-50" />
          <div className="relative flex items-center rounded-[2rem] bg-surface-container-lowest p-4 shadow-sm">
            <MaterialIcon
              name="auto_awesome"
              className="mx-4 text-3xl text-primary"
            />
            <input
              className="w-full border-none bg-transparent px-2 py-4 text-xl font-medium text-on-surface placeholder:text-outline-variant focus:ring-0 md:text-2xl"
              placeholder="1 cup of oatmeal with blueberries..."
              type="text"
              aria-label="Describe food in natural language"
            />
            <button
              type="button"
              className="rounded-full bg-primary px-8 py-4 font-bold tracking-wide text-on-primary transition-transform hover:scale-105"
            >
              Add
            </button>
          </div>
        </div>
        <p className="mt-4 text-center text-sm font-medium italic text-on-surface-variant">
          &quot;Two scrambled eggs and a piece of whole grain toast&quot;
        </p>
      </section>

      <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="rounded-[2.5rem] bg-surface-container-low p-8 md:col-span-8">
          <div className="mb-10 flex items-center justify-between">
            <h3 className="text-2xl font-bold tracking-tight">Macronutrients</h3>
            <MaterialIcon
              name="analytics"
              className="text-on-surface-variant"
            />
          </div>
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-3">
            <div className="flex flex-col gap-4">
              <div className="flex items-end justify-between">
                <span className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">
                  Protein
                </span>
                <span className="text-lg font-bold">
                  {g.macros.protein.current}
                  <span className="ml-1 text-xs text-outline">
                    /{g.macros.protein.goal}g
                  </span>
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-surface-container-highest">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${g.macros.proteinPct}%` }}
                />
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-end justify-between">
                <span className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">
                  Carbs
                </span>
                <span className="text-lg font-bold">
                  {g.macros.carbs.current}
                  <span className="ml-1 text-xs text-outline">
                    /{g.macros.carbs.goal}g
                  </span>
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-surface-container-highest">
                <div
                  className="h-full rounded-full bg-tertiary"
                  style={{ width: `${g.macros.carbsPct}%` }}
                />
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-end justify-between">
                <span className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">
                  Fats
                </span>
                <span className="text-lg font-bold">
                  {g.macros.fats.current}
                  <span className="ml-1 text-xs text-outline">
                    /{g.macros.fats.goal}g
                  </span>
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-surface-container-highest">
                <div
                  className="h-full rounded-full bg-on-tertiary-fixed-variant"
                  style={{ width: `${g.macros.fatsPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[2.5rem] bg-surface-container-highest p-8 md:col-span-4">
          <div>
            <h3 className="mb-2 text-2xl font-bold tracking-tight">Hydration</h3>
            <p className="text-sm text-on-surface-variant">
              Stay mindful of your intake.
            </p>
          </div>
          <div className="mt-8 flex items-center gap-2">
            <div className="flex gap-1">
              {Array.from({ length: 6 }).map((_, i) => (
                <MaterialIcon
                  key={i}
                  name="water_drop"
                  filled={i < g.hydration.filledDrops}
                  className={
                    i < g.hydration.filledDrops
                      ? "text-primary"
                      : "text-outline-variant"
                  }
                />
              ))}
            </div>
            <span className="ml-auto text-lg font-bold text-primary">
              {g.hydration.currentL}L{" "}
              <span className="text-xs font-normal text-on-surface-variant">
                / {g.hydration.goalL}L
              </span>
            </span>
          </div>
        </div>
      </div>

      <section>
        <div className="mb-8 flex items-center justify-between">
          <h3 className="text-2xl font-bold tracking-tight">Recent</h3>
          <Link
            href="/history"
            className="text-sm font-bold text-primary hover:underline"
          >
            View All History
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dashboardRecent.map((item) => (
            <button
              key={item.id}
              type="button"
              className="group flex items-center gap-4 rounded-3xl bg-surface-container-lowest p-5 text-left transition-all duration-300 hover:scale-[1.02] hover:bg-white"
            >
              <div className="relative h-14 w-14 overflow-hidden rounded-2xl bg-surface-container-high">
                <Image
                  src={item.imageUrl}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="56px"
                />
              </div>
              <div className="flex-1">
                <p className="font-bold leading-tight text-on-surface">
                  {item.name}
                </p>
                <p className="text-xs text-on-surface-variant">
                  {item.kcal} kcal
                </p>
              </div>
              <MaterialIcon
                name="add_circle"
                className="text-outline-variant transition-colors group-hover:text-primary"
              />
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
