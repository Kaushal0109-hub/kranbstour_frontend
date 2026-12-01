"use client";

export default function TravelError({ reset }) {
  return (
    <main className="mx-auto max-w-2xl px-6 py-24 text-center">
      <h1 className="text-4xl font-bold text-royal">Travel information is temporarily unavailable</h1>
      <p className="mt-4 text-muted-foreground">Please try again in a moment.</p>
      <button className="mt-6 rounded-full bg-royal px-5 py-3 text-white" onClick={reset}>Try again</button>
    </main>
  );
}
