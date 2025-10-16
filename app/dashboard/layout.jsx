import DashboardHeader from "@/components/dashboard-header/dashboard-header";

export default function DashboardLayout({ children }) {
  return (
    <>
      <DashboardHeader />
      <main className="p-8">{children}</main>
    </>
  );
}
