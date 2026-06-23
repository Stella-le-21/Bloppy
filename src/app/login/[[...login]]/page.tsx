import { SignIn } from "@clerk/nextjs";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-pink px-6" style={{ background: "var(--color-pink, #fbc1d4)" }}>
      <SignIn path="/login" routing="path" signUpUrl="/sign-up" />
    </main>
  );
}
