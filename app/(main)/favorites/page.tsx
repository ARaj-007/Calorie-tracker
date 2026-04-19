import Image from "next/image";
import Link from "next/link";
import { MaterialIcon } from "@/components/material-icon";
import { favoriteItems, featuredFavorite } from "@/lib/mock-data";
import { getRecentLogsLimit } from "@/lib/data/food-logs";

export default function FavoritesPage() {
  const feat = featuredFavorite;
  const recentLogs = getRecentLogsLimit(12);
  return (
    <main className="mx-auto max-w-7xl px-6 pt-8 md:px-8">
      <section className="mb-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="mb-3 block text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Quick Logging
            </span>
            <h2 className="text-5xl font-extralight leading-none tracking-tight text-on-surface md:text-6xl">
              Your Daily Essentials
            </h2>
          </div>
          <div className="relative w-full md:w-80">
            <input
              className="w-full rounded-full border-none bg-surface-container-low px-6 py-4 text-on-surface placeholder:text-outline transition-all focus:ring-1 focus:ring-primary-container"
              placeholder="Search your ledger..."
              type="search"
              aria-label="Search ledger"
            />
            <MaterialIcon
              name="search"
              className="absolute right-5 top-4 text-outline"
            />
          </div>
        </div>
      </section>

      <section className="mb-16">
        <div className="mb-8 flex items-center justify-between">
          <h3 className="text-lg font-semibold tracking-tight text-on-surface">
            Starred Favorites
          </h3>
          <Link
            href="/history"
            className="text-sm font-medium text-primary hover:underline"
          >
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4">
          <div className="group relative flex h-[400px] flex-col justify-between overflow-hidden rounded-full bg-primary-container p-8 md:col-span-2 md:row-span-2">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-20 transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url('${feat.imageUrl}')` }}
              role="presentation"
            />
            <div className="relative flex items-start justify-between">
              <div>
                {feat.badge ? (
                  <span className="rounded-full bg-surface-container-lowest/80 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary backdrop-blur-md">
                    {feat.badge}
                  </span>
                ) : null}
                <h4 className="mt-4 max-w-[200px] text-3xl font-bold text-on-primary-container">
                  {feat.name}
                </h4>
              </div>
              <button
                type="button"
                className="rounded-full bg-surface-container-lowest p-4 text-primary shadow-lg transition-all hover:scale-110"
                aria-label="Add featured favorite"
              >
                <MaterialIcon name="add" className="text-3xl" />
              </button>
            </div>
            <div className="relative flex items-end justify-between">
              <div className="flex gap-6">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-tighter text-on-primary-container/60">
                    Calories
                  </span>
                  <span className="text-xl font-bold text-on-primary-container">
                    {feat.kcal}
                  </span>
                </div>
                {feat.proteinG != null ? (
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-tighter text-on-primary-container/60">
                      Protein
                    </span>
                    <span className="text-xl font-bold text-on-primary-container">
                      {feat.proteinG}g
                    </span>
                  </div>
                ) : null}
              </div>
              <button type="button" className="text-primary-dim" aria-label="Starred">
                <MaterialIcon name="star" filled />
              </button>
            </div>
          </div>

          {favoriteItems.map((f) => (
            <div
              key={f.id}
              className="group flex cursor-pointer flex-col justify-between rounded-3xl bg-surface-container-low p-6 transition-colors hover:bg-surface-container-highest"
            >
              <div className="flex items-start justify-between">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-primary">
                  <MaterialIcon name={f.icon} />
                </div>
                <button
                  type="button"
                  className="rounded-full bg-white p-2 text-primary opacity-0 shadow-sm transition-opacity group-hover:opacity-100"
                  aria-label={`Add ${f.name}`}
                >
                  <MaterialIcon name="add" />
                </button>
              </div>
              <div>
                <h4 className="mb-1 text-lg font-bold">{f.name}</h4>
                <p className="text-sm text-on-surface-variant">{f.detail}</p>
              </div>
              <div className="mt-4 flex items-center justify-between">
                {f.tag ? (
                  <span className="text-xs font-medium text-primary">
                    {f.tag}
                  </span>
                ) : (
                  <span />
                )}
                <MaterialIcon
                  name="star"
                  filled
                  className="text-sm text-primary"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-24">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-semibold tracking-tight text-on-surface">
            Recent Logs
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="rounded-full bg-primary px-4 py-2 text-xs font-bold uppercase tracking-widest text-on-primary"
            >
              All
            </button>
            <button
              type="button"
              className="rounded-full bg-surface-container-high px-4 py-2 text-xs font-bold uppercase tracking-widest text-on-surface-variant transition-colors hover:bg-primary-container"
            >
              Meals
            </button>
            <button
              type="button"
              className="rounded-full bg-surface-container-high px-4 py-2 text-xs font-bold uppercase tracking-widest text-on-surface-variant transition-colors hover:bg-primary-container"
            >
              Snacks
            </button>
          </div>
        </div>
        <div className="space-y-3">
          {recentLogs.map((log) => (
            <div
              key={log.id}
              className="group flex flex-col gap-4 rounded-3xl bg-surface-container-low p-4 transition-all hover:bg-surface-container-highest sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-6">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl shadow-sm">
                  <Image
                    src={log.imageUrl}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div>
                  <h5 className="font-bold text-on-surface">{log.name}</h5>
                  <p className="text-sm text-on-surface-variant">{log.meta}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-6 sm:gap-12">
                <div className="hidden gap-8 sm:flex">
                  <div className="text-center">
                    <p className="text-[10px] font-bold uppercase text-outline">
                      Carbs
                    </p>
                    <p className="font-semibold">{log.macros.carbs}g</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] font-bold uppercase text-outline">
                      Prot
                    </p>
                    <p className="font-semibold">{log.macros.protein}g</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] font-bold uppercase text-outline">
                      Fat
                    </p>
                    <p className="font-semibold">{log.macros.fat}g</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-lg font-bold text-primary">
                    {log.kcal}{" "}
                    <span className="text-xs font-medium text-outline">
                      kcal
                    </span>
                  </span>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      className="flex h-10 w-10 items-center justify-center rounded-full text-outline-variant transition-colors hover:text-primary"
                      aria-label="Star"
                    >
                      <MaterialIcon name="star" />
                    </button>
                    <button
                      type="button"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-on-primary shadow-md transition-transform hover:scale-105"
                      aria-label="Add log"
                    >
                      <MaterialIcon name="add" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <button
            type="button"
            className="rounded-full bg-surface-container-highest px-8 py-3 text-xs font-bold uppercase tracking-widest text-primary transition-colors hover:bg-primary-container"
          >
            Load more history
          </button>
        </div>
      </section>
    </main>
  );
}
