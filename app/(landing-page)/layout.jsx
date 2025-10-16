import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

// Components
import LandingFooter from "@/components/landing-footer";
import LandingHeader from "@/components/landing-header/landing-header";

export default function LandingLayout({ children }) {
  const token = cookies().get("token");
  const tokenInfo = jwt.decode(token?.value);

  return (
    <main className="relative">
      <LandingHeader tokenData={tokenInfo} />
      <section>{children}</section>
      <LandingFooter />
    </main>
  );
}
