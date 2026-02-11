import { Link } from "react-router-dom";

export function WhatCanYouBuild() {
  return (
    <section
      id="what-we-build"
      className="border-b border-zinc-200 py-16 md:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl font-semibold text-zinc-900 md:text-3xl">
          What Can You Build?
        </h2>
        <p className="mt-6 text-zinc-600">
          We build software — web apps, mobile apps, platforms, APIs,
          integrations, and automation. We work with your marketing and design
          teams — or bring in our own — and build systems to track users,
          automate internal infrastructure to reduce overhead, and understand
          users so you can iterate on real value quickly.
        </p>
        <p className="mt-4 text-zinc-600">
          We focus on the intersection of software and business: not generic
          software, but systems that create measurable leverage.
        </p>
        <Link
          to="/what-we-build"
          className="mt-6 inline-block text-sm font-medium text-zinc-700 underline-offset-4 hover:underline"
        >
          Explore what we build →
        </Link>
      </div>
    </section>
  );
}
