// Components
import LandingFooter from "@/components/landing-footer";

export default function DetailLayout({ children }) {
  return (
    <main>
      <section>{children}</section>
      <LandingFooter />
    </main>
  );
}
