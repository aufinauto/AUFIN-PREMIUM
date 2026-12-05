import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Administrace | ICONcars" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="admin-light min-h-screen bg-stone-50 text-graphite">{children}</div>;
}
