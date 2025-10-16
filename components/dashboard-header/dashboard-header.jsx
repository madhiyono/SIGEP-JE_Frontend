import { cookies } from "next/headers";

// Library
import { AdminMenu } from "./admin-menu";
import { UserMenu } from "./user-menu";
import jwt from "jsonwebtoken";

// Components
import DashboardHeaderMenu from "./dashboard-header-menu";
import DashboardNotification from "./dashboard-notification";
import DashboardAvatar from "./dashboard-avatar";

export default function DashboardHeader() {
  const token = cookies().get("token");
  const tokenData = jwt.decode(token?.value);

  return (
    <header className="flex justify-between items-center p-4 border-b-2 bg-amber-600">
      {/* Left Side */}
      <section className="w-full flex xl:space-x-12">
        <div className="shadow-md font-semibold px-4 py-2 bg-white rounded order-last xl:order-first">
          {tokenData?.role === "Admin" ? "Administrator" : "User"}
        </div>
        <DashboardHeaderMenu
          menu={tokenData?.role === "Admin" ? AdminMenu : UserMenu}
        />
      </section>
      {/* Right Side */}
      <section className="flex justify-end items-center space-x-4 ml-4 xl:ml-0">
        {/* <DashboardNotification /> */}
        <DashboardAvatar name={tokenData?.name} email={tokenData?.email} />
      </section>
    </header>
  );
}
