"use client";

export default function HeroSpotlightCard() {
  return (
    <section className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:py-24">
      <div
        className="
          relative overflow-hidden rounded-3xl border border-white/10
          bg-neutral-950 px-6 py-16 sm:px-12 sm:py-24
          shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_0_0_1px_rgba(255,255,255,0.03)]
        "
      >
        {/* background spotlights */}
        <div
          aria-hidden
          className="
            pointer-events-none absolute inset-0
            [background:
              radial-gradient(900px_420px_at_-10%_-20%,rgba(255,255,255,0.10),transparent_60%),
              radial-gradient(700px_360px_at_110%_120%,rgba(255,255,255,0.08),transparent_60%),
              radial-gradient(800px_280px_at_50%_-30%,rgba(255,255,255,0.06),transparent_60%)
            ]
          "
        />
        {/* soft vignette */}
        <div
          aria-hidden
          className="
            pointer-events-none absolute inset-0
            [mask-image:radial-gradient(70%_70%_at_50%_50%,black,transparent)]
            bg-black/40
          "
        />
        {/* fine grain */}
        <div
          aria-hidden
          className="
            pointer-events-none absolute inset-0 opacity-[0.08]
            [background-image:repeating-radial-gradient(circle_at_0_0,rgba(255,255,255,0.15),rgba(255,255,255,0.15)_0.5px,transparent_0.5px,transparent_2px)]
            mix-blend-overlay
          "
        />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Transform Your Business with
          </h1>

          <p className="mt-4 text-3xl italic tracking-tight text-neutral-300 sm:mt-5 sm:text-6xl">
            Cutting-Edge Technology
          </p>

          <p className="mx-auto mt-6 max-w-2xl text-base/7 text-neutral-300 sm:text-lg/8">
            A clear explanation of the process and a link to a submission form.
            This is key for a community-driven directory.
          </p>

          <div className="mt-10">
            <button
              type="button"
              className="
                inline-flex items-center justify-center gap-2
                rounded-full bg-white px-5 py-2.5 text-sm font-medium text-neutral-900
                shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_1px_2px_rgba(0,0,0,0.25)]
                transition
                hover:bg-white/90 focus-visible:outline-none
                focus-visible:ring-2 focus-visible:ring-white/70
              "
            >
              Request a Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
