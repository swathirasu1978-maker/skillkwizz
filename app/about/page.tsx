
"use client";

import Image from "next/image";

export default function AboutPage() {
  return (
    <>
      {/* Hero Section with Background Video */}
      <section className="relative flex min-h-[520px] w-full items-center overflow-hidden bg-[#00418d] pt-24 text-white">
        <video
          className="absolute inset-0 z-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/aboutpage/about_video.png"
        >
          <source
            src="/images/homepage/banner_video.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>

        <div className="absolute inset-0 z-[1] bg-[#00366f]/50" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16">
          <h1 className="mb-6 text-center text-4xl font-bold md:text-5xl">
            ELEVATE YOUR BUSINESS
          </h1>

          <p className="mx-auto mb-8 max-w-3xl text-center text-sm md:text-base">
            Skill Assessments Done With The Utmost Knowledge, Integrity,
            Trust, Respect And Security. Our Objective Is To Provide You
            With Accurate Insights Into The Skill Levels Of Your Current
            And Prospective Workforce.
          </p>

          <div className="flex justify-center">
            <button
              type="button"
              className="rounded-md bg-[#f73e5d] px-8 py-3 font-medium text-white transition-all hover:bg-[#df294b]"
            >
              Sign Up
            </button>
          </div>
        </div>

        <div className="pointer-events-none absolute right-0 top-0 z-[2] hidden h-full w-1/2 opacity-20 md:block">
          <Image
            src="/images/homepage/home_globe.gif"
            alt="SkillKwiz assessment platform"
            width={600}
            height={400}
            className="h-full w-full object-contain"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full bg-white py-8">
        <div className="mx-auto grid max-w-7xl auto-rows-min grid-cols-1 gap-6 px-6 md:grid-cols-3">

          {/* Vision */}
          <div className="group flex min-h-[250px] flex-col items-center overflow-hidden rounded-lg bg-white p-6 text-center shadow-lg transition-all duration-500 hover:bg-[#00418d]">
            <Image
              src="/images/aboutpage/eye.gif"
              alt="Our vision"
              width={200}
              height={200}
              className="mb-4 h-auto max-h-32 w-auto object-contain"
            />

            <h3 className="font-bold text-[#272727] transition-colors duration-300 group-hover:text-white">
              OUR VISION
            </h3>

            <p className="mt-4 text-center text-sm text-[#272727] opacity-100 transition-all duration-500 group-hover:text-white">
              We envision a future where skill assessments empower companies
              to grow confidently by hiring and developing talent based on
              data, not guesswork.
            </p>
          </div>

          {/* Mission */}
          <div className="group flex min-h-[250px] flex-col items-center overflow-hidden rounded-lg bg-white p-6 text-center shadow-lg transition-all duration-500 hover:bg-[#00418d]">
            <Image
              src="/images/aboutpage/mission.gif"
              alt="Our mission"
              width={200}
              height={200}
              className="mb-4 h-auto max-h-32 w-auto object-contain"
            />

            <h3 className="font-bold text-[#272727] transition-colors duration-300 group-hover:text-white">
              OUR MISSION
            </h3>

            <p className="mt-4 text-center text-sm text-[#272727] opacity-100 transition-all duration-500 group-hover:text-white">
              We envision a future where skill assessments empower companies
              to grow confidently by hiring and developing talent based on
              data, not guesswork.
            </p>
          </div>

          {/* Purpose */}
          <div className="group flex min-h-[250px] flex-col items-center overflow-hidden rounded-lg bg-white p-6 text-center shadow-lg transition-all duration-500 hover:bg-[#00418d]">
            <Image
              src="/images/aboutpage/purpose.gif"
              alt="Our purpose"
              width={200}
              height={200}
              className="h-auto max-h-32 w-auto object-contain"
            />

            <h3 className="mt-4 font-bold text-[#272727] transition-colors duration-300 group-hover:text-white">
              OUR PURPOSE
            </h3>

            <p className="mt-4 text-center text-sm text-[#272727] opacity-100 transition-all duration-500 group-hover:text-white">
              We envision a future where skill assessments empower companies
              to grow confidently by hiring and developing talent based on
              data, not guesswork.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="w-full bg-white py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center gap-8 md:flex-row">

            <div className="w-full md:w-1/2">
              <h2 className="mb-6 text-3xl font-bold text-[#00418d] md:text-4xl">
                Who We Are ?
              </h2>

              <p className="mb-6 text-[#272727]">
                We are your partner in skill assessment. Our expertise lies in
                assessing skill levels in people and quantifying them...
              </p>

              <p className="mb-4 text-sm text-[#272727]">
                "SkillKwiz has a single purpose and that is to create
                stakeholder value..."
              </p>

              <p className="text-sm text-[#272727]">
                -Venugopal B A
                <br />
                CEO, SkillKwiz
              </p>
            </div>

            <div className="flex w-full justify-center gap-4 md:w-1/2">
              <Image
                src="/images/aboutpage/about_who_we_are-0.png"
                alt="Team collaboration"
                height={200}
                width={100}
                className="h-auto w-auto rounded-lg animate-float-delay-2"
              />

              <Image
                src="/images/aboutpage/about_who_we_are-1.png"
                alt="Team collaboration"
                height={200}
                width={100}
                className="h-auto w-auto rounded-lg animate-float-delay-1"
              />

              <Image
                src="/images/aboutpage/about_who_we_are-2.png"
                alt="Team collaboration"
                height={200}
                width={100}
                className="h-auto w-auto rounded-lg animate-float-delay-2"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="w-full bg-white py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-start gap-8 md:flex-row">

            <div className="w-full md:w-1/3">
              <div className="relative">
                <div className="bg-[#f73e5d] p-4">
                  <Image
                    src="/images/aboutpage/Venugopal.png"
                    alt="CEO Venugopal"
                    width={300}
                    height={300}
                    className="h-auto w-full"
                  />
                </div>

                <div className="bg-[#f73e5d] py-3 text-center text-xl font-bold text-white">
                  CEO
                </div>
              </div>
            </div>

            <div className="w-full md:w-2/3">
              <p className="mb-6 text-[#272727]">
                Venugopal B A, a veteran leader in the IT industry with
                experience spanning 24 years in senior leadership roles, has
                chosen to take on the mantle of leading SkillKwiz. His
                understanding of one of the key challenges faced by the services
                sector gave birth to the vision that is SkillKwiz today.
              </p>

              <p className="text-[#272727]">
                With a rich background in the technology industry, he aims to
                establish SkillKwiz as an AI first and foremost company. He is
                poised to take SkillKwiz to its next level of growth by turning
                it into a company that is shaped entirely by the market it
                serves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Page Video Section */}
      <section className="w-full bg-white py-10">
        <div className="mx-auto max-w-7xl px-6">
          <div className="overflow-hidden rounded-lg bg-gray-100 shadow-md">
            <video
              className="aspect-video w-full object-contain"
              controls
              preload="metadata"
              poster="/images/aboutpage/about_video.png"
              playsInline
            >
              <source
                src="/images/aboutpage/about_video.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>
    </>
  );
}
