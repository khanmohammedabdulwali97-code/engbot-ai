"use client";

import React from "react";
import { TrustedBySection } from "./components/TrustedBySection";
import { useState } from "react";


export default function Home() {
  const [selectedPlan, setSelectedPlan] = useState<"basic" | "advanced" | "premium">(
    "advanced" // default selected
  );
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* NAVBAR */}
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-sky-500 to-emerald-400 text-sm font-bold">
              EB
            </div>
            <div>
              <div className="text-lg font-semibold tracking-tight">
                EngBot.<span className="text-sky-400">AI</span>
              </div>
              <p className="text-xs text-slate-400">
                AI Chatbots &amp; Automation
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm  md:flex">
            <a href="#solutions" className="hover:text-sky-400">
              Solutions
            </a>
            <a href="#features" className="hover:text-sky-400">
              What Bots Do
            </a>
            <a href="#pricing" className="hover:text-sky-400">
              Pricing
            </a>
            <a href="#how-it-works" className="hover:text-sky-400">
              How It Works
            </a>
            <a href="#demo" className="hover:text-sky-400">
              Live Demo
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="rounded-lg border border-slate-600 bg-slate-950 px-4 py-2 text-xs font-semibold text-slate-100 shadow-sm hover:border-sky-500 hover:text-sky-300"
            >
              Contact
            </a>
            <a
              href="/signin"
              className="rounded-lg border border-slate-600 bg-slate-950 px-4 py-2 text-xs font-semibold text-slate-100 shadow-sm hover:border-sky-500 hover:text-sky-300"
            >
              Sign in
            </a>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 md:pt-16">
        {/* HERO */}

        {/* Right: hero text */}
        <div className="md:order-2">
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-50 md:text-4xl lg:text-5xl">
            AI chatbots &amp; automation
            <span className="block text-sky-400">
              designed for small business teams.
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-sm text-slate-300 md:text-base">
            EngBot.AI builds intelligent agents that live on your website and
            WhatsApp, capture leads, answer questions, schedule appointments,
            and push everything into clean automation flows built on a visual
            workflow engine.
          </p>

          {/* {this is grid section need to add below } */}
          {/* <div className="mt-6 grid gap-4 text-xs text-slate-300 md:text-sm md:grid-cols-3">
            <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
              <div className="font-semibold text-slate-100">
                24/7 instant replies
              </div>
              <p className="mt-1 text-slate-400">
                Never miss a lead or a question — even at 2AM.
              </p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
              <div className="font-semibold text-slate-100">
                Built for your workflows
              </div>
              <p className="mt-1 text-slate-400">
                Agents designed around how you actually work: leads, bookings,
                support, and follow-ups.
              </p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
              <div className="font-semibold text-slate-100">
                Automation built-in
              </div>
              <p className="mt-1 text-slate-400">
                A visual automation engine connects your agent to Sheets, CRM,
                email, WhatsApp, and more.
              </p>
            </div>
          </div> */}
        </div>
        <section className="grid gap-10 md:grid-cols-[2fr,3fr] md:items-center">
          {/* Left: mockup */}
          {/* <div className="rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 p-4 text-xs text-slate-200 shadow-xl shadow-sky-500/15 md:order-1">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-[11px] text-slate-400">
              <span>Live Preview · Restaurant Bot</span>
              <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] text-emerald-300">
                AI Online
              </span>
            </div>
            <div className="mt-3 space-y-3">
              <div className="flex items-start gap-2">
                <div className="mt-1 h-6 w-6 rounded-full bg-slate-700" />
                <div className="rounded-xl bg-slate-800/80 px-3 py-2">
                  Hi! 👋 I&apos;d like to book a table for 4 people tonight at
                  7PM. Is that possible?
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-indigo-500 text-[10px]">
                  EB
                </div>
                <div className="space-y-2">
                  <div className="rounded-xl bg-slate-900/80 px-3 py-2">
                    Absolutely! 🎉 We have availability at{" "}
                    <span className="font-semibold text-sky-300">7:00 PM</span>{" "}
                    for 4 guests.
                  </div>
                  <div className="rounded-xl bg-slate-900/80 px-3 py-2">
                    Please confirm:
                    <ul className="mt-1 list-inside list-disc text-slate-300">
                      <li>Your name</li>
                      <li>Phone number</li>
                      <li>Any dietary preferences</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/70 p-3 text-[11px] text-slate-300">
                Automation behind this:
                <ul className="mt-1 list-inside list-disc text-slate-400">
                  <li>Save reservation details to a sheet/CRM</li>
                  <li>Notify owner via email / WhatsApp</li>
                  <li>Send confirmation message to customer</li>
                </ul>
              </div>
            </div>
          </div> */}
        </section>

        {/* TRUSTED BY / CATEGORY STRIP */}
        <section className="mt-16 mb-22">
          <TrustedBySection />
        </section>
        {/* LIVE DEMO (HIGH, RIGHT AFTER HERO) */}
        <section
          id="demo"
          className="mt-10 rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-sky-950 px-4 py-6 md:px-6 md:py-8"
        >
          <div className="mx-auto flex max-w-5xl flex-col gap-8 md:flex-row md:items-center">
            <div>
              <div className="inline-flex mb-6 items-center rounded-full border border-sky-700/60 bg-sky-900/30 px-3 py-1 text-[11px] font-medium text-sky-200">
                Live Demo
              </div>
              {/* Right: creative demo image/content */}
              {/* Right: creative demo image/content — RESTAURANT VERSION */}
              <div className="flex-1 rounded-2xl border border-slate-800 bg-slate-950/80 p-8 text-xs text-slate-200 shadow-xl shadow-sky-900/40">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Example · Restaurant Booking</span>
                  {/* <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">
                    Demo preview
                  </span> */}
                </div>

                <div className="mt-3 space-y-3">
                  {/* Customer message */}
                  <div className="flex items-start gap-2">
                    <div className="mt-1 h-6 w-6 rounded-full bg-slate-700" />
                    <div className="rounded-xl bg-slate-800/80 px-3 py-2">
                      Hi! I’d like to book a table for 4 people tonight at 7 PM. Is that available?
                    </div>
                  </div>

                  {/* Bot reply */}
                  <div className="flex items-start gap-2">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-indigo-500 text-[10px]">
                      EB
                    </div>
                    <div className="space-y-2">
                      <div className="rounded-xl bg-slate-900/80 px-3 py-2">
                        Yes! 🎉 We have availability at <span className="text-sky-300 font-semibold">7:00 PM</span>.
                      </div>

                      <div className="rounded-xl bg-slate-900/80 px-3 py-2">
                        To confirm the reservation, can you share:
                        <ul className="mt-1 list-inside list-disc text-slate-300">
                          <li>Your name</li>
                          <li>Phone number</li>
                          <li>Any dietary preferences</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Behind the scenes */}
                  <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/90 p-3 text-[11px] text-slate-300">
                    In this restaurant demo, the agent:
                    <ul className="mt-1 list-inside list-disc text-slate-400">
                      <li>Saves booking details to a reservations sheet / CRM</li>
                      <li>Sends a confirmation email or SMS to the customer</li>
                      <li>Notifies the restaurant owner instantly</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            {/* Left: text + mini form */}
            <div className="flex-1">
              {/* <div className="inline-flex items-center rounded-full border border-sky-700/60 bg-sky-900/30 px-3 py-1 text-[11px] font-medium text-sky-200">
                Live Demo
              </div> */}
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-50">
                See an EngBot.AI agent in action
              </h2>
              <p className="mt-2 text-sm text-slate-200">
                Choose a use case and share your details. We&apos;ll send you a
                short interactive demo that shows exactly how the agent would
                talk to your customers and what happens in the background.
              </p>

              <form className="mt-5 space-y-3 text-xs text-slate-200">
                <div className="grid gap-3 md:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-slate-200">Your name</label>
                    <input
                      className="w-full rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 text-[11px] outline-none placeholder:text-slate-500 focus:border-sky-500"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-slate-200">
                      Email address
                    </label>
                    <input
                      className="w-full rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 text-[11px] outline-none placeholder:text-slate-500 focus:border-sky-500"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-slate-200">Business type</label>
                  <input
                    className="w-full rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 text-[11px] outline-none placeholder:text-slate-500 focus:border-sky-500"
                    placeholder="Restaurant, real estate, clinic..."
                  />
                </div>
                <div>
                  <label className="mb-1 block text-slate-200">
                    What demo do you want to see?
                  </label>
                  <textarea
                    rows={3}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 text-[11px] outline-none placeholder:text-slate-500 focus:border-sky-500"
                    placeholder="Example: booking flow for salon, real estate lead qualification, clinic intake..."
                  />
                </div>
                <button
                  type="button"
                  className="mt-1 inline-flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-sky-500 to-indigo-500 px-4 py-2 text-[11px] font-semibold text-white shadow-md shadow-sky-500/40 hover:opacity-95"
                >
                  Request Live Demo Link
                </button>
              </form>

              <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-slate-200">
                {[
                  "Reception / Front Desk",
                  "Appointment Setter",
                  "Lead Qualification",
                  "Customer Support",
                  "Online Store Q&A",
                  "Clinic Intake",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-700 bg-slate-950/70 px-3 py-1"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>


          </div>
        </section>
        {/* HOW IT HELPS SECTION – different bg box */}
        <section className="mt-12 rounded-3xl  border-slate-800 bg-slate-950/80 px-5 py-10 md:px-7 md:py-12">
          <div className="grid gap-10 md:grid-cols-[1.3fr,1.7fr] md:items-center">
            {/* LEFT SIDE */}
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-50 text-center">
                How EngBot.AI Helps Your Business
              </h2>
              <p className="mt-3 text-sm text-slate-300 text-center">
                AI chatbots and automation are not just "nice-to-have". They solve the unsexy
                problems that slow you down every day: missed customers, repetitive questions,
                manual data entry, and slow follow-ups.
              </p>
              {/* 3 Cards → Side-by-side */}
              <div className="mt-10 grid gap-4 md:grid-cols-3">
                <div className="rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-3">
                  <div className="text-md font-semibold text-emerald-300">
                    24/7 instant replies
                  </div>
                  <div className="mt-1 text-sm text-slate-400">
                    Never miss a lead or a question — even at 2AM.
                  </div>
                </div>
                <div className="rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-3">
                  <div className="text-md font-semibold text-emerald-300">
                    Built for your workflows
                  </div>
                  <div className="mt-1 text-sm text-slate-400">
                    Agents designed around how you actually work: leads, bookings, support, and follow-ups.
                  </div>
                </div>
                <div className="rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-3">
                  <div className="text-md font-semibold text-emerald-300">
                    Automation built-in
                  </div>
                  <div className="mt-1 text-sm text-slate-400">
                    A visual automation engine connects your agent to Sheets, CRM, email, WhatsApp, and more.
                  </div>
                </div>
              </div>
            </div>
            {/* RIGHT SIDE */}
            <div className="grid gap-4 text-sm text-slate-300">
              <div className=" border-slate-800 bg-slate-900/80 p-3">
                <div className="font-semibold text-slate-50">No more missed customers</div>
                <p className="mt-1 text-slate-400">
                  Your agent replies instantly 24/7 even when you're busy or closed so you never lose leads again.
                </p>
              </div>

              <div className=" border-slate-800 bg-slate-900/80 p-3">
                <div className="font-semibold text-slate-50">Save time & reduce stress</div>
                <p className="mt-1 text-slate-400">
                  Let AI handle repeated questions. Your team focuses only on high value conversations.
                </p>
              </div>

              <div className=" border-slate-800 bg-slate-900/80 p-3">
                <div className="font-semibold text-slate-50">More leads & bookings</div>
                <p className="mt-1 text-slate-400">
                  Every conversation becomes a chance to capture details and convert into a sale.
                </p>
              </div>

              <div className=" border-slate-800 bg-slate-900/80 p-3">
                <div className="font-semibold text-slate-50">One-time cost, ongoing value</div>
                <p className="mt-1 text-slate-400">
                  Avoid heavy SaaS subscriptions. Pay once. Optional maintenance available.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* WHAT YOUR BOTS CAN DO (darker bg strip) */}
        <section
          id="features"
          className="  border-slate-900 bg-slate-950/90 px-5 py-10 md:px-7 md:py-12"
        >
          <div className="text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-50">
              What EngBot.AI Chatbots Can Do
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Your AI chatbot is more than a chatbox it&apos;s an intelligent
              digital assistant that supports customers, captures leads, and
              automates your business around the clock.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: "🤖",
                title: "Instant Customer Support",
                desc: "Answers questions about pricing, hours, services, menus, and products instantly, any time of day.",
              },
              {
                icon: "📥",
                title: "Capture Leads Automatically",
                desc: "Collects name, email, phone, and requirements and sends them straight to your inbox or CRM-friendly sheet.",
              },
              {
                icon: "🎯",
                title: "Qualify High-Quality Leads",
                desc: "Asks smart questions about budget, timeline, and intent to mark leads as hot, warm, or low interest.",
              },
              {
                icon: "📅",
                title: "Book Appointments & Tables",
                desc: "Lets customers book tables, calls, or appointments and syncs with calendar tools like Google Calendar or Calendly.",
              },
              {
                icon: "🛒",
                title: "E-Commerce Assistance",
                desc: "Helps with shipping, returns, and product questions, and collects details for remarketing and support.",
              },
              {
                icon: "🌐",
                title: "Website + WhatsApp",
                desc: "Supports customers on your website and WhatsApp Business so they can contact you however they prefer.",
              },
              {
                icon: "⚙️",
                title: "Automation Behind the Bot",
                desc: "Uses a visual automation engine behind the scenes to save data, send emails/SMS, update your systems, create tasks, and more—reliably and repeatably.",
              },
              {
                icon: "💼",
                title: "Smart Business Assistant",
                desc: "Sends you lead notifications, summaries, and reminders so you always know what’s happening in your funnel.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="relative rounded-2xl bg-gradient-to-br from-slate-800/70 via-slate-900 to-slate-950 p-[1px] shadow-lg shadow-sky-900/40"
              >
                <div className="h-full rounded-2xl bg-slate-950/95 p-4">
                  <div className="text-2xl">{card.icon}</div>
                  <div className="mt-3 text-sm font-semibold text-slate-50">
                    {card.title}
                  </div>
                  <p className="mt-2 text-xs text-slate-300">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* USE CASES – lighter band so it feels different */}
        <section
          id="use-cases"
          className="mt-16 rounded-3xl border border-slate-800 bg-slate-900/60 px-6 py-8 lg:px-8 lg:py-8 max-w-6xl mx-auto"
        >
          {/* HEADER */}
          <div className="text-center">
            <h2 className="text-2xl lg:text-3xl font-semibold text-white">
              High-Impact Use Cases
            </h2>
            <p className="mt-2 text-slate-300 text-xs lg:text-sm">
              We design AI agents around specific, high-value jobs in your business — not just generic chat.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5 auto-rows-[210px] lg:auto-rows-[230px]">

            {/* RIGHT TALL CARD (2 ROWS) */}
            <div className="md:row-span-2 rounded-2xl bg-gradient-to-b from-sky-500 to-cyan-400 p-[1px] shadow-xl">
              <div className="h-full rounded-2xl bg-slate-950/60 px-4 py-4 lg:px-5 lg:py-5 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] uppercase text-slate-200 font-semibold tracking-wide">
                    Live Conversations, 24/7
                  </div>
                  <h3 className="mt-2 text-sm lg:text-base font-semibold text-white">
                    AI reception &amp; customer service that never sleeps.
                  </h3>
                  <p className="mt-2 text-xs lg:text-sm text-slate-300">
                    Greet visitors, answer FAQs, and route important requests to the right
                    person or channel — across web chat, WhatsApp, and more.
                  </p>
                </div>
                {/* decorative “chat” block */}
                <div className="mt-3 flex justify-center">
                  <div className="h-24 w-28 lg:h-28 lg:w-32 rounded-2xl bg-gradient-to-br from-sky-500/40 via-cyan-400/30 to-emerald-400/40 shadow-lg shadow-sky-900/40 animate-pulse" />
                </div>
              </div>
            </div>

            {/* BOTTOM LEFT SMALL CARD */}
            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-4 lg:px-5 lg:py-5">
              <div className="text-[10px] uppercase text-slate-400 font-semibold">
                Support &amp; Front Desk
              </div>
              <h3 className="mt-2 text-sm lg:text-base text-white font-semibold">
                Answer questions before customers give up.
              </h3>
              <p className="mt-2 text-xs lg:text-sm text-slate-300">
                AI service agents handle policies, order updates &amp; basic questions
                so your human team can focus on complex cases.
              </p>
            </div>

            {/* BOTTOM MIDDLE SMALL CARD */}
            <div className="rounded-2xl bg-gradient-to-br from-purple-600 via-fuchsia-500 to-orange-400 p-[1px]">
              <div className="h-full rounded-2xl bg-slate-950/70 px-4 py-4 lg:px-5 lg:py-5 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] uppercase text-fuchsia-200 font-semibold">
                    E-Commerce Support &amp; Sales
                  </div>
                  <h3 className="mt-2 text-sm lg:text-base text-white font-semibold">
                    Guide shoppers to the right product.
                  </h3>
                  <p className="mt-2 text-xs lg:text-sm text-slate-300">
                    Answer product questions, explain shipping &amp; returns,
                    and collect details for remarketing.
                  </p>
                </div>
                {/* small decorative block */}
                <div className="mt-3 ">
                  <div className="h-7 lg:h-8 w-full  rounded-xl bg-gradient-to-tr from-fuchsia-400/40 via-purple-400/40 to-amber-300/40 shadow-md shadow-fuchsia-900/40 animate-pulse" />
                </div>
              </div>
            </div>

            {/* BOTTOM WIDE CARD */}
            <div className="md:col-span-2 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-400 p-[1px]">
              <div className="h-full rounded-2xl bg-slate-950/80 px-4 py-4 lg:px-5 lg:py-5 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] uppercase text-emerald-200 font-semibold">
                    Acquire &amp; Book Customers
                  </div>
                  <h3 className="mt-2 text-sm lg:text-base text-white font-semibold">
                    Turn website visitors into qualified leads and confirmed bookings.
                  </h3>
                  <p className="mt-2 text-xs lg:text-sm text-slate-300">
                    Lead qualification and appointment agents ask smart questions,
                    capture intent, and send only ready-to-talk leads into your CRM or calendar.
                  </p>
                </div>

                <div className="mt-3">
                  <div className="h-7 lg:h-8 w-full rounded-lg bg-gradient-to-r from-emerald-500/40 via-green-400/40 to-lime-400/40 shadow-inner animate-pulse" />
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* SOLUTIONS */}
        <section id="solutions" className="mt-20">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-50">
            Ready-to-Use Solutions
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            We start with proven chatbot + automation setups for common business
            types and then tailor them to your workflows.
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <h3 className="text-sm font-semibold text-slate-50">
                🍽 Restaurant Engagement Bot
              </h3>
              <p className="mt-2 text-xs text-slate-300">
                Shows menu, hours, and location, takes booking requests, answers
                FAQs (vegan, halal, parking), and sends reservation details to
                your email or a structured sheet.
              </p>
              <p className="mt-3 text-xs font-medium text-sky-300">
                Great for: restaurants, cafés, cloud kitchens.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <h3 className="text-sm font-semibold text-slate-50">
                🏡 Real Estate Lead Bot
              </h3>
              <p className="mt-2 text-xs text-slate-300">
                Collects buyer/seller details, asks about budget, location, and
                timeline, qualifies leads, and sends hot leads straight to your
                email or CRM entry point.
              </p>
              <p className="mt-3 text-xs font-medium text-sky-300">
                Great for: realtors, brokers, property managers.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <h3 className="text-sm font-semibold text-slate-50">
                🛒 E-Commerce Support Bot
              </h3>
              <p className="mt-2 text-xs text-slate-300">
                Answers questions about shipping, returns, and products, helps
                customers decide, and collects details for remarketing. Phase 2:
                connect to your store to check order status.
              </p>
              <p className="mt-3 text-xs font-medium text-sky-300">
                Great for: online stores, D2C brands, ecommerce agencies.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <h3 className="text-sm font-semibold text-slate-50">
                📞 AI Call &amp; Voice Agent (Optional)
              </h3>
              <p className="mt-2 text-xs text-slate-300">
                For businesses that also want AI to handle phone calls. We help
                design and configure voice agents for lead intake, appointment
                setting, and basic customer service using modern voice AI
                platforms.
              </p>
              <p className="mt-3 text-xs font-medium text-amber-300">
                Ideal for: clinics, real estate, restaurants, home services.
                Available as a custom add-on.
              </p>
            </div>
          </div>
        </section>

        {/* INDUSTRIES */}
        {/* <section className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-50">
            Industries We Serve
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            EngBot.AI is built for modern service businesses that want to look
            professional, respond fast, and automate more of their daily work.
          </p>

          <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-slate-200">
            {[
              "Restaurants & Food",
              "Real Estate & Property",
              "Online Stores & D2C",
              "Salons, Spas & Clinics",
              "Home & Repair Services",
              "Gyms & Fitness",
              "Agencies & Freelancers",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-700 bg-slate-950/70 px-3 py-1"
              >
                {item}
              </span>
            ))}
          </div>
        </section> */}

        {/* PHONE MOCKUP / MULTI-CHANNEL (side-by-side) */}
        <section className="py-24 md:py-32">
          <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">

            {/* LEFT: DEVICE MOCKUP (now on LEFT for desktop) */}
            <div className="order-1 md:order-1 flex justify-center">
              <div className="relative h-[430px] w-[200px] md:h-[480px] md:w-[230px] rounded-[2rem] border border-slate-700 bg-slate-900/90 p-4 shadow-2xl shadow-sky-900/40">

                {/* notch */}
                <div className="mx-auto mb-4 h-5 w-20 rounded-full bg-slate-800" />

                {/* messages */}
                <div className="space-y-3 text-[12px] text-slate-100">
                  <div className="flex justify-start">
                    <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-slate-800 px-3 py-2">
                      Hi! I’d like to book a haircut tomorrow afternoon. Any slots?
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-sky-600/90 px-3 py-2">
                      Yes 👋 We have availability at 3:30 PM and 5:00 PM. Which time works better?
                    </div>
                  </div>

                  <div className="flex justify-start">
                    <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-slate-800 px-3 py-2">
                      5:00 PM is perfect.
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-sky-600/90 px-3 py-2">
                      Done ✅ You're booked! Confirmation SMS sent.
                    </div>
                  </div>
                </div>

                {/* channels */}
                <div className="absolute right-[-3rem] top-12 flex flex-col gap-3 text-xs">
                  <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-emerald-300">WA</span>
                  <span className="rounded-full bg-sky-500/20 px-3 py-1 text-sky-300">FB</span>
                  <span className="rounded-full bg-pink-500/20 px-3 py-1 text-pink-300">IG</span>
                  <span className="rounded-full bg-slate-500/20 px-3 py-1 text-slate-200">WEB</span>
                </div>

              </div>
            </div>

            {/* RIGHT: TEXT CONTENT */}
            <div className="order-2 md:order-2 text-left">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-50">
                One Agent. Every Channel.
              </h2>

              <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                Your EngBot.AI agent can start on your website, then expand to WhatsApp,
                Instagram, Facebook, and other channels—without rebuilding anything.
                The same automation engine powers all conversations.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                <li className="flex gap-3">
                  <span className="text-emerald-400">•</span>
                  Consistent answers across all channels
                </li>
                <li className="flex gap-3">
                  <span className="text-emerald-400">•</span>
                  Unified lead capture into Sheets / CRM
                </li>
                <li className="flex gap-3">
                  <span className="text-emerald-400">•</span>
                  Shared automation flows for follow-ups
                </li>
                <li className="flex gap-3">
                  <span className="text-emerald-400">•</span>
                  Easy to add new channels later
                </li>
              </ul>
            </div>

          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" >
          <div className="text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-50">
              Simple, One-Time Pricing
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              One-time setup.{" "}
              <span className="font-semibold">$0/month required</span> on all
              plans. Maintenance plans are optional for businesses that want
              ongoing improvements.
            </p>
          </div>

          {/* PLANS */}
          <div className="mt-8 grid gap-5 md:grid-cols-3">

            {/* BASIC */}
            <button
              type="button"
              onClick={() => setSelectedPlan("basic")}
              className={[
                "flex flex-col rounded-2xl p-5 text-left transition-all duration-200 focus:outline-none",
                "hover:-translate-y-1 hover:border-sky-500/50 hover:shadow-lg hover:shadow-sky-500/20",
                selectedPlan === "basic"
                  ? "border border-sky-500/70 bg-slate-900 shadow-xl shadow-sky-500/30"
                  : "border border-slate-800 bg-slate-900/80"
              ].join(" ")}
            >
              <div className={[
                "text-xs font-semibold uppercase tracking-wide",
                selectedPlan === "basic" ? "text-sky-300" : "text-slate-400"
              ].join(" ")} >
                Basic Chatbot
              </div>
              <div className="mt-2 text-2xl font-semibold text-slate-50">
                $199
                <span className="text-sm font-normal text-slate-400">
                  {" "}· one time
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-300">
                For small businesses that need a clean, guided chatbot.
              </p>
              <ul className="mt-4 flex-1 list-inside list-disc text-xs text-slate-300">
                <li>Button/menu-based chatbot</li>
                <li>Up to 20 FAQs</li>
                <li>Lead capture form</li>
                <li>Email or Google Sheet integration</li>
                <li>Website widget setup</li>
                <li>1 revision</li>
                <li className="mt-2 text-emerald-300">
                  Lifetime basic support: $0/month required
                </li>
              </ul>
            </button>

            {/* ADVANCED – MOST POPULAR */}
            <button
              type="button"
              onClick={() => setSelectedPlan("advanced")}
              className={[
                "relative flex flex-col rounded-2xl p-5 text-left transition-all duration-200 focus:outline-none",
                "hover:-translate-y-1 hover:border-sky-500 hover:shadow-xl hover:shadow-sky-500/40",
                selectedPlan === "advanced"
                  ? "border border-sky-500/70 bg-slate-900 shadow-xl shadow-sky-500/30"
                  : "border border-slate-800 bg-slate-900/80"
              ].join(" ")}
            >
              <div className="absolute right-4 top-4 rounded-full bg-sky-500/20 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-sky-200">
                Most popular
              </div>
              <div className={[
                "text-xs font-semibold uppercase tracking-wide",
                selectedPlan === "advanced" ? "text-sky-300" : "text-slate-400"
              ].join(" ")}>
                Advanced AI + Automation
              </div>
              <div className="mt-2 text-2xl font-semibold text-slate-50">
                $599
                <span className="text-sm font-normal text-slate-400">
                  {" "}· one time
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-300">
                GPT-powered AI chatbot with automation flows connected to your
                tools.
              </p>
              <ul className="mt-4 flex-1 list-inside list-disc text-xs text-slate-300">
                <li>AI chatbot (GPT-based)</li>
                <li>Custom automation flows built for your business</li>
                <li>CRM / Sheets / email integration</li>
                <li>Lead qualification logic</li>
                <li>Website or WhatsApp deployment</li>
                <li>Basic analytics overview</li>
                <li className="mt-2 text-emerald-300">
                  Lifetime basic support: $0/month required
                </li>
              </ul>
            </button>

            {/* PREMIUM */}
            <button
              type="button"
              onClick={() => setSelectedPlan("premium")}
              className={[
                "flex flex-col rounded-2xl p-5 text-left transition-all duration-200 focus:outline-none",
                "hover:-translate-y-1 hover:border-sky-500/50 hover:shadow-lg hover:shadow-sky-500/20",
                selectedPlan === "premium"
                  ? "border border-sky-500/70 bg-slate-900 shadow-xl shadow-sky-500/30"
                  : "border border-slate-800 bg-slate-900/80"
              ].join(" ")}
            >
              <div className={[
                "text-xs font-semibold uppercase tracking-wide",
                selectedPlan === "premium" ? "text-sky-300" : "text-slate-400"
              ].join(" ")}>
                Premium Automation Suite
              </div>
              <div className="mt-2 text-2xl font-semibold text-slate-50">
                $1,299
                <span className="text-sm font-normal text-slate-400">
                  {" "}· one time
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-300">
                For teams that want advanced multi-channel AI agents and deeper
                workflow automation.
              </p>
              <ul className="mt-4 flex-1 list-inside list-disc text-xs text-slate-300">
                <li>Everything in Advanced AI</li>
                <li>Website + WhatsApp bot</li>
                <li>Custom API integrations</li>
                <li>Automated email/SMS follow-ups</li>
                <li>Advanced workflow logic</li>
                <li>Priority setup &amp; adjustments</li>
                <li className="mt-2 text-emerald-300">
                  Lifetime basic support: $0/month required
                </li>
              </ul>
            </button>
          </div>

          {/* OPTIONAL MAINTENANCE PLANS */}
          <div className="mt-25 rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
            <h3 className="text-sm font-semibold text-slate-50">
              Maintenance Plans
            </h3>
            <p className="mt-2 text-xs text-slate-300">
              Maintenance is not required. Your chatbot works with a one-time
              setup. But if you want continuous improvements and new features,
              you can add a maintenance plan anytime.
            </p>

            <div className="mt-4 grid gap-4 md:grid-cols-3 text-xs">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
                <div className="font-semibold text-slate-50">
                  Basic Maintenance: $29/month
                </div>
                <ul className="mt-2 list-inside list-disc text-slate-300">
                  <li>Monthly small updates</li>
                  <li>Bug fixes &amp; tweaks</li>
                  <li>Performance checks</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
                <div className="font-semibold text-slate-50">
                  Pro Maintenance: $59/month
                </div>
                <ul className="mt-2 list-inside list-disc text-slate-300">
                  <li>Everything in Basic</li>
                  <li>New chatbot flows &amp; FAQs</li>
                  <li>Regular optimization</li>
                  <li>Light automation updates</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
                <div className="font-semibold text-slate-50">
                  Premium Maintenance: $99/month
                </div>
                <ul className="mt-2 list-inside list-disc text-slate-300">
                  <li>Everything in Pro</li>
                  <li>Priority support</li>
                  <li>New features &amp; flows anytime</li>
                  <li>API &amp; integration updates</li>
                </ul>
              </div>
            </div>

            <p className="mt-3 text-[11px] text-slate-400">
              You can start with one-time pricing only and add maintenance later
              if you see value in continuous improvements.
            </p>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="mt-22">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-50">
            How We Work With You
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            A simple, clear process from idea to live AI agent and automation.
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Step 1
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-50">
                Discovery
              </div>
              <p className="mt-2 text-xs text-slate-300">
                You tell us about your business, typical customer questions, and
                the workflows you want to automate.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Step 2
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-50">
                Build &amp; Integrate
              </div>
              <p className="mt-2 text-xs text-slate-300">
                We design your chatbot conversations, then orchestrate
                automation flows in a visual workflow engine that connects your
                CRM, calendars, messaging channels, and internal tools—so every
                step is traceable, editable, and easy to extend later.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Step 3
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-50">
                Launch &amp; Refine
              </div>
              <p className="mt-2 text-xs text-slate-300">
                We deploy your AI agent, gather real usage feedback, and make
                improvements so it keeps getting better over time.
              </p>
            </div>
          </div>
        </section>

        {/* INTEGRATIONS STRIP */}
        {/* <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-50">
            Works With Your Existing Stack
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            We connect your AI agent to the tools you already use—so it becomes
            a natural part of your operations instead of “one more platform”.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px] text-slate-300">
            <span className="rounded-full border border-slate-700 bg-slate-950/80 px-3 py-1">
              Websites (Next.js, WordPress, Webflow)
            </span>
            <span className="rounded-full border border-slate-700 bg-slate-950/80 px-3 py-1">
              WhatsApp Business
            </span>
            <span className="rounded-full border border-slate-700 bg-slate-950/80 px-3 py-1">
              Google Sheets
            </span>
            <span className="rounded-full border border-slate-700 bg-slate-950/80 px-3 py-1">
              Email (Gmail / SMTP)
            </span>
            <span className="rounded-full border border-slate-700 bg-slate-950/80 px-3 py-1">
              CRMs (HubSpot, Zoho, etc.)
            </span>
            <span className="rounded-full border border-slate-700 bg-slate-950/80 px-3 py-1">
              Calendars &amp; bookings
            </span>
          </div>

          <p className="mt-3 text-[11px] text-slate-500">
            For more advanced setups, we can integrate with APIs and automation
            platforms on a case-by-case basis.
          </p>
        </section> */}

        {/* UNDER THE HOOD / FOR TECHNICAL BUYERS */}
        {/* <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-50">
            Under the Hood (For Technical Teams)
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            EngBot.AI agents are not just UI widgets they sit on top of a
            workflow-first automation layer.
          </p>

          <div className="mt-4 grid gap-4 md:grid-cols-3 text-xs text-slate-300">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
              <div className="font-semibold text-slate-50">
                Workflow-centric design
              </div>
              <p className="mt-1 text-slate-400">
                Each agent is backed by an explicit workflow: triggers,
                branches, actions, and error paths—easy to reason about, test,
                and extend.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
              <div className="font-semibold text-slate-50">
                API-friendly automation layer
              </div>
              <p className="mt-1 text-slate-400">
                Integrates with CRMs, calendars, messaging, and internal
                services via APIs and webhooks, so the agent can actually “do
                things”, not just respond.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
              <div className="font-semibold text-slate-50">
                Observable &amp; maintainable
              </div>
              <p className="mt-1 text-slate-400">
                Flows are visual and inspectable, making it simple to debug,
                monitor, and iterate as your business logic evolves over time.
              </p>
            </div>
          </div>
        </section> */}

        {/* CONTACT / CTA */}
        <section id="contact" className="mt-25 mb-10">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 md:p-8">
            <div className="grid gap-6 md:grid-cols-2 md:items-center">
              <div>
              </div>

              <form className="space-y-3 text-xs text-slate-200">
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight text-slate-50">
                    Let&apos;s Build Your First AI Chatbot
                  </h2>
                  <p className="mt-2 text-sm text-slate-300">
                    Share a few details about your business, and we&apos;ll suggest
                    a tailored chatbot + automation setup with a clear one-time
                    price — no obligation and no monthly fees required.
                  </p>
                  <p className="mt-3 text-xs text-slate-400">
                    Prefer email? Reach us at{" "}
                    <span className="text-sky-300">contact@engbot.ai</span>{" "}
                    (placeholder).
                  </p>
                </div>

                <div>
                  <label className="mb-1 block text-slate-300">
                    Your name
                  </label>
                  <input
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs outline-none placeholder:text-slate-500 focus:border-sky-500"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-slate-300">
                    Business name
                  </label>
                  <input
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs outline-none placeholder:text-slate-500 focus:border-sky-500"
                    placeholder="Your restaurant, store, agency..."
                  />
                </div>
                <div>
                  <label className="mb-1 block text-slate-300">
                    Email address
                  </label>
                  <input
                    type="email"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs outline-none placeholder:text-slate-500 focus:border-sky-500"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-slate-300">
                    What do you want to automate?
                  </label>
                  <textarea
                    rows={3}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs outline-none placeholder:text-slate-500 focus:border-sky-500"
                    placeholder="Example: Answer FAQs, capture leads from my website, help with bookings..."
                  />
                </div>
                <button
                  type="button"
                  className="w-full rounded-lg bg-gradient-to-r from-sky-500 to-indigo-500 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-sky-500/40 hover:opacity-95"
                >
                  Request Free Proposal
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 bg-slate-950/95">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-slate-500 md:flex-row">
          <div>
            © {new Date().getFullYear()} EngBot.AI · AI Chatbots &amp;
            Automation
          </div>
          <div className="flex gap-4">
            <a href="#solutions" className="hover:text-sky-400">
              Solutions
            </a>
            <a href="#pricing" className="hover:text-sky-400">
              Pricing
            </a>
            <a href="#demo" className="hover:text-sky-400">
              Live Demo
            </a>
            <a href="#contact" className="hover:text-sky-400">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
