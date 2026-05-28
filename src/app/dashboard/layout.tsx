import { AsideComponentDashboard } from "@/components/dashboard/AsideComponentDashboard";

interface DashboardLayoutProps {
  children: React.ReactNode;
  products: React.ReactNode;
  blogs: React.ReactNode;
  setting: React.ReactNode;
}

export default function PanelLayout({
  children,
  products,
  blogs,
  setting,
}: DashboardLayoutProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[16rem_1fr] min-h-screen bg-zinc-100 text-zinc-900 antialiased">
      {/* Sidebar navigation */}
      <AsideComponentDashboard />

      {/* Main content stream */}
      <main className="flex flex-col gap-6 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
        {/* Main core view */}
        <section className="rounded-2xl border border-zinc-300/60 bg-zinc-50 p-6 shadow-xs">
          {children}
        </section>

        {/* Parallel slots container */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-zinc-300/60 bg-zinc-50 p-6 shadow-xs lg:col-span-2">
            {products}
          </div>
          
          <div className="rounded-2xl border border-zinc-300/60 bg-zinc-50 p-6 shadow-xs">
            {blogs}
          </div>
          
          <div className="rounded-2xl border border-zinc-300/60 bg-zinc-50 p-6 shadow-xs md:col-span-2 lg:col-span-3">
            {setting}
          </div>
        </section>
      </main>
    </div>
  );
}
