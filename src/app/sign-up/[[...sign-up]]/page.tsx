import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-pink px-6" style={{ background: "var(--color-pink, #fbc1d4)" }}>
      <SignUp path="/sign-up" routing="path" signInUrl="/login" />
    </main>
  );
}
