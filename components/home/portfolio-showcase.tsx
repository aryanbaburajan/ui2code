"use client";

import React from "react";
import BadgeHighlight from "../ui/badge-highlight";

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="group relative flex flex-col border border-white/10 p-6 pb-0 shadow-[0_0_0_1px_rgba(255,255,255,0.03)] transition hover:border-white/20">
      {children}
    </div>
  );
}

function CardMedia({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-6 overflow-hidden rounded-t-xl border border-b-0 border-white/10 bg-gradient-to-b from-white/10 to-transparent">
      <div className="aspect-[16/9] w-full">{children}</div>
    </div>
  );
}

export default function PortfolioShowcase() {
  return (
    <section className="w-full bg-[#0b0d12] py-16 text-white/90">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {/* Top header */}
        <div className="grid items-start gap-8 md:grid-cols-5">
          <div className="md:col-span-3">
            <div className="mb-4">
              <BadgeHighlight showDot>Latest Project</BadgeHighlight>
            </div>
            <h1 className="text-5xl font-semibold leading-tight text-white">
              Your Tomorrow Enhanced
            </h1>
            <h1 className="mt-2 text-5xl italic text-white/70">
              Today Tech Forward
            </h1>
          </div>
          <div className="md:col-span-2">
            <p className="text-sm leading-6 text-white/70">
              We craft impactful experiences for your customers, transforming
              their journey and ensuring every interaction is a memorable one.
            </p>
            <button className="mt-6 inline-flex items-center justify-center rounded-full border border-white/15 bg-white text-sm font-medium text-black px-4 py-2 transition hover:bg-white/90">
              View All Project
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="mt-12 grid gap-18 md:grid-cols-2">
          {/* Card 1 */}
          <Card>
            <div className="flex flex-wrap gap-2">
              <BadgeHighlight>UX Audit</BadgeHighlight>
              <BadgeHighlight>UI Redesign</BadgeHighlight>
              <BadgeHighlight>2025</BadgeHighlight>
            </div>
            <h3 className="mt-4 text-3xl font-semibold text-white">
              Shopwave - E-commerce App Redesign
            </h3>
            <p className="mt-2 text-sm leading-6 text-white/70">
              A case study redesigning a fashion e-commerce app for better UX
              and conversion.
            </p>
            <CardMedia>
              <img src="/home/1.png"></img>
            </CardMedia>
          </Card>

          {/* Card 2 */}
          <Card>
            <div className="flex flex-wrap gap-2">
              <BadgeHighlight>UX Audit</BadgeHighlight>
              <BadgeHighlight>UI Redesign</BadgeHighlight>
              <BadgeHighlight>2025</BadgeHighlight>
            </div>
            <h3 className="mt-4 text-3xl font-semibold text-white">
              EduMate - Online Learning Dashboard
            </h3>
            <p className="mt-2 text-sm leading-6 text-white/70">
              A dashboard for students to manage their courses, assignments, and
              performance.
            </p>
            <CardMedia>
              <img src="/home/2.png"></img>
            </CardMedia>
          </Card>

          {/* Card 3 */}
          <Card>
            <div className="flex flex-wrap gap-2">
              <BadgeHighlight>UX Audit</BadgeHighlight>
              <BadgeHighlight>UI Redesign</BadgeHighlight>
              <BadgeHighlight>2025</BadgeHighlight>
            </div>
            <h3 className="mt-4 text-3xl font-semibold text-white">
              Eventory - Event Planning & RSVP Tool
            </h3>
            <p className="mt-2 text-sm leading-6 text-white/70">
              A sleek platform to create, manage, and share event invites with
              live RSVP tracking.
            </p>
            <CardMedia>
              <img src="/home/3.png"></img>
            </CardMedia>
          </Card>

          {/* Card 4 */}
          <Card>
            <div className="flex flex-wrap gap-2">
              <BadgeHighlight>UX Audit</BadgeHighlight>
              <BadgeHighlight>UI Redesign</BadgeHighlight>
              <BadgeHighlight>2025</BadgeHighlight>
            </div>
            <h3 className="mt-4 text-3xl font-semibold text-white">
              ByteCart - B2B Wholesale E-commerce Platform
            </h3>
            <p className="mt-2 text-sm leading-6 text-white/70">
              A business-focused e-commerce site for wholesale tech and hardware
              products.
            </p>
            <CardMedia>
              <img src="/home/4.png"></img>
            </CardMedia>
          </Card>
        </div>
      </div>
    </section>
  );
}
