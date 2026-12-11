import { Suspense } from "react";
import { connection } from "next/server";
import { studioCopy } from "@/content/booking";
import { staffLoginConfigured } from "@/lib/booking/staff-auth";
import { LoginForm } from "@/components/studio/LoginForm";

const copy = studioCopy.login;

export default function StudioLoginPage() {
  return (
    <div className="flex max-w-[440px] flex-col gap-6">
      <h1 className="font-display text-5xl font-black uppercase">{copy.title}</h1>
      <Suspense fallback={null}>
        <LoginContent />
      </Suspense>
    </div>
  );
}

/** Reads the environment at request time: on Cloudflare the secrets aren't available at build. */
async function LoginContent() {
  await connection();
  if (!staffLoginConfigured()) return <p className="text-[#ff8a80]">{copy.notConfigured}</p>;
  return (
    <>
      <LoginForm />
      {process.env.NODE_ENV !== "production" && !process.env.STUDIO_PASSWORD && (
        <p className="text-sm text-text-subtle">{copy.devHint}</p>
      )}
    </>
  );
}
