// Middleware handles all redirects for "/":
// - Not logged in → /login
// - Logged in → /dashboard
// This component never actually renders.
export default function RootPage() {
  return null;
}
