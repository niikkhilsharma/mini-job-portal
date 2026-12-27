"use client";

import ThemeToggle from "@/components/ui/theme-toggle";

export default function ProfilePage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 py-10">
      <h1 className="text-2xl font-semibold text-foreground">Profile</h1>
      <p className="mt-2 text-muted">Your profile details will show up here.</p>
      <ThemeToggle type="dropdown" />
    </main>
  );
}
