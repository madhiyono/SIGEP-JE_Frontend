export default function AuthLayout({ children }) {
  return (
    <main className="max-h-screen max-w-full">
      <div>{children}</div>
    </main>
  );
}
