"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type DashboardTab = "overview" | "orders" | "inventory";
type TrendMetric = "revenue" | "orders";

const KPI_CARDS = [
  {
    label: "Net Sales (30d)",
    value: "—",
    hint: "Awaiting analytics API",
    toneClass:
      "bg-emerald-50/90 border-emerald-200/80 dark:bg-emerald-950/35 dark:border-emerald-800/50",
  },
  {
    label: "Orders Placed",
    value: "—",
    hint: "Awaiting orders API",
    toneClass:
      "bg-rose-50/90 border-rose-200/80 dark:bg-rose-950/35 dark:border-rose-800/50",
  },
  {
    label: "COD Risk Queue",
    value: "—",
    hint: "Awaiting risk API",
    toneClass:
      "bg-amber-50/90 border-amber-200/80 dark:bg-amber-950/35 dark:border-amber-800/50",
  },
  {
    label: "Active Shipments",
    value: "—",
    hint: "Pathao · Steadfast · RedX",
    toneClass:
      "bg-indigo-50/90 border-indigo-200/80 dark:bg-indigo-950/35 dark:border-indigo-800/50",
  },
];

const HOURLY_SEGMENTS = [
  { hour: "09h", ratio: 0.35, color: "#6366f1" },
  { hour: "11h", ratio: 0.55, color: "#8b5cf6" },
  { hour: "13h", ratio: 0.7, color: "#06b6d4" },
  { hour: "15h", ratio: 0.5, color: "#10b981" },
  { hour: "17h", ratio: 0.8, color: "#f59e0b" },
  { hour: "19h", ratio: 0.9, color: "#ec4899" },
  { hour: "21h", ratio: 0.65, color: "#6366f1" },
  { hour: "23h", ratio: 0.4, color: "#06b6d4" },
];

export function AdminDashboardView() {
  const [activeTab, setActiveTab] = React.useState<DashboardTab>("overview");
  const [trendMetric, setTrendMetric] = React.useState<TrendMetric>("revenue");
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(10);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Stats &amp; Operations
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Live store metrics will populate once connected to FastAPI admin
            endpoints.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Dashboard sections"
          className="flex items-center gap-6 border-b border-border"
        >
          {(
            [
              { id: "overview", label: "Overview" },
              { id: "orders", label: "Orders" },
              { id: "inventory", label: "Inventory" },
            ] as const
          ).map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "-mb-px border-b-2 pb-3 text-sm font-semibold transition-colors",
                  isSelected
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <section
        aria-label="Key performance indicators"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {KPI_CARDS.map((card) => (
          <article
            key={card.label}
            className={cn(
              "rounded-2xl border p-5 transition-transform duration-200 hover:-translate-y-0.5",
              card.toneClass
            )}
          >
            <p className="text-xs font-medium text-muted-foreground">
              {card.label}
            </p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">
              {card.value}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{card.hint}</p>
          </article>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <article className="rounded-2xl border border-border bg-card p-6 shadow-xs lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-card-foreground">
                Nine-Week Performance
              </h2>
              <p className="text-xs text-muted-foreground">
                Weekly trend preview ({trendMetric === "revenue" ? "BDT" : "Orders"})
              </p>
            </div>
            <div className="inline-flex rounded-full border border-border bg-muted p-1">
              <button
                type="button"
                onClick={() => setTrendMetric("revenue")}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                  trendMetric === "revenue"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Revenue
              </button>
              <button
                type="button"
                onClick={() => setTrendMetric("orders")}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                  trendMetric === "orders"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Orders
              </button>
            </div>
          </div>

          <div className="mt-6 h-56 w-full">
            <svg
              viewBox="0 0 600 200"
              className="h-full w-full overflow-visible"
              role="img"
              aria-label="Nine-week performance chart placeholder"
            >
              <defs>
                <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              <line
                x1="0"
                y1="40"
                x2="600"
                y2="40"
                stroke="currentColor"
                strokeOpacity="0.08"
              />
              <line
                x1="0"
                y1="100"
                x2="600"
                y2="100"
                stroke="currentColor"
                strokeOpacity="0.08"
              />
              <line
                x1="0"
                y1="160"
                x2="600"
                y2="160"
                stroke="currentColor"
                strokeOpacity="0.12"
              />
              <path
                d={
                  trendMetric === "revenue"
                    ? "M0,95 C75,85 130,110 200,98 C265,86 310,70 375,92 C430,112 480,45 535,62 C565,70 585,68 600,64 L600,160 L0,160 Z"
                    : "M0,110 C80,95 145,75 215,90 C285,105 330,60 400,72 C460,82 510,50 600,58 L600,160 L0,160 Z"
                }
                fill="url(#areaFill)"
              />
              <path
                d={
                  trendMetric === "revenue"
                    ? "M0,95 C75,85 130,110 200,98 C265,86 310,70 375,92 C430,112 480,45 535,62 C565,70 585,68 600,64"
                    : "M0,110 C80,95 145,75 215,90 C285,105 330,60 400,72 C460,82 510,50 600,58"
                }
                fill="none"
                stroke="#6366f1"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="mt-2 flex justify-between text-xs text-muted-foreground">
            <span>Week 1</span>
            <span>Week 3</span>
            <span>Week 5</span>
            <span>Week 7</span>
            <span>Week 9</span>
          </div>
        </article>

        <article className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs lg:col-span-5">
          <div>
            <h2 className="text-base font-semibold text-card-foreground">
              Order Activity Window
            </h2>
            <p className="text-xs text-muted-foreground">
              Hourly distribution across Bangladesh Standard Time
            </p>
          </div>

          <div className="my-6 flex flex-col items-center justify-center gap-5">
            <div className="relative flex size-40 items-center justify-center rounded-full border-8 border-muted">
              <div className="text-center">
                <p className="text-xl font-bold tracking-tight text-foreground">
                  BST
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Peak window pending
                </p>
              </div>
            </div>

            <div className="grid w-full grid-cols-4 gap-2">
              {HOURLY_SEGMENTS.map((segment) => (
                <div
                  key={segment.hour}
                  className="flex flex-col items-center gap-1 rounded-xl border border-border bg-background p-2"
                >
                  <div className="flex h-8 w-2 items-end overflow-hidden rounded-full bg-muted">
                    <div
                      style={{
                        height: `${Math.round(segment.ratio * 100)}%`,
                        backgroundColor: segment.color,
                      }}
                      className="w-full rounded-full"
                    />
                  </div>
                  <span className="text-[10px] font-medium text-muted-foreground">
                    {segment.hour}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </article>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-muted-foreground">
            Total records: <span className="font-semibold text-foreground">0</span>
          </p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <label htmlFor="admin-rows-per-page">Rows per page:</label>
            <select
              id="admin-rows-per-page"
              value={rowsPerPage}
              onChange={(changeEvent) =>
                setRowsPerPage(Number(changeEvent.target.value))
              }
              className="h-9 rounded-lg border border-input bg-background px-2 text-sm text-foreground"
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-muted/50 text-xs font-semibold text-muted-foreground uppercase">
              <tr>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3">Risk</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Total (BDT)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-10 text-center text-sm text-muted-foreground"
                >
                  No {activeTab} records loaded yet. Connect FastAPI admin
                  endpoints to stream live data.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs text-muted-foreground">Page 1 of 1</p>
          <div className="flex items-center gap-2">
            <Button type="button" variant="outline" size="sm" disabled>
              Previous
            </Button>
            <Button type="button" variant="outline" size="sm" disabled>
              Next
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
