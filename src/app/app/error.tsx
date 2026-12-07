"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <div className="card p-8"><h1 className="!text-2xl">Something went wrong</h1><p className="my-3">Try again in a moment.</p><button className="btn btn-sm" onClick={reset}>Try again</button></div>;
}
