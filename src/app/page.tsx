"use client";

import { ArrowBigRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <div className="relative isolate pt-14 home-class">
        {/* 🔹 Background Gradient */}
        <div
          className="absolute inset-x-0 top-28 -z-10 transform-gpu overflow-hidden blur-3xl"
          aria-hidden="true"
        >
          <div
            className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg]
            bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
          />
        </div>

        {/* 🔹 Content Section */}
        <div className="py-3 sm:py-2 lg:pb-20 relative z-10 flex flex-col items-center text-center ">
          {/* Heading + Description */}
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl hover:!text-gray-400 transition-colors">
              Chat With Anyone, anywhere!
            </h1>
            <p className="mt-4 text-lg ">
              You speak your language, they speak their language.{" "}
              <span className="font-semibold text-indigo-600 dark:text-indigo-500">Let AI handle the translation.</span>
            </p>

            {/* Buttons */}
            <div className="mt-4 flex justify-center gap-6">
              <Link
                href="/chat"
                className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Get Started
              </Link>
              <Link
                href="/pricing"
                className="text-sm font-semibold leading-6 flex items-center gap-1 hover:text-gray-500"
              >
                View Pricing <ArrowBigRight className="inline-block size-5" />
              </Link>
            </div>
          </div>

          {/* Video Section */}
          <div className="mt-4 sm:mt-14 w-full flex justify-center">
            <div
              className="w-full flex justify-center
    rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10
    lg:rounded-2xl lg:p-4"
            >
              <video
                src="/my-vid.mp4"
                autoPlay
                loop
                muted
                playsInline
                controls={false}
                className="max-h-[600px]  mx-auto rounded-lg"
              />
            </div>
          </div>

        </div>

        <div
          className="absolute inset-x-0 top-28 -z-10 transform-gpu overflow-hidden blur-3xl"
          aria-hidden="true"
        >
          <div
            className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg]
            bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
          />
        </div>
      </div>
    </main>
  );
}
