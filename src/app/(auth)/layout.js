export default function AuthLayout({ children }) {
  return (
    <div className="auth-container min-h-screen">
      <main>{children}</main>
    </div>
  );
}