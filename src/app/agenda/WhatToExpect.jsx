import React from "react";

const WhatToExpect = () => {
  return (
    <section className="w-7XL bg-[#222222] py-16 relative overflow-hidden">

      {/* Right effect */}
      <div
        className="
          pointer-events-none
          absolute
          -right-60
          top-1/4
          -translate-y-1/2
          h-[450px]
          w-[450px]
          rounded-full
          bg-[#A47864]/20
          blur-3xl
        "
      />

      {/* Left effect */}
      <div
        className="
          pointer-events-none
          absolute
          -left-60
          top-1/2
          -translate-y-1/2
          h-[350px]
          w-[370px]
          rounded-full
          bg-[#A47864]/20
          blur-3xl
        "
      />

      <div className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <h2 className="text-center text-3xl md:text-6xl font-bold text-[#ffffff] mb-12">
          What to expect
        </h2>

        <div className="space-y-12">

          {/* Purpose Powered Performances */}
          <div className="grid gap-6 items-stretch md:grid-cols-2">

            <div className="order-2 md:order-1">
              <h3 className="text-2xl md:text-4xl font-bold text-[#ffffff] mb-2">
                Purpose-Powered <br/> Performances
              </h3>
              <p className="text-xl md:text-2xl  font-normal leading-relaxed text-[#ffffff]">
                Experience powerful live performances that go beyond
                entertainment. From spoken word poetry and scavenger<br/>
                hunts to sustainable fashion showcases, music, and <br/>
                dance — each experience is crafted to spark civic <br/>
                empathy, ignite dialogue, and reflect the realities of our<br/>
                shared social landscape.<br/> These are performances with 
                purpose, where creativity <br/> becomes a call to action.
              </p>
            </div>

            <div className="overflow-hidden rounded-md order-1 md:order-2 h-full">
              <img
                src="/wte-1.png"
                alt="Purpose-powered performances"
                className="w-full h-full object-cover grayscale"
              />
            </div>

          </div>

          {/* PESTLE Panels */}
          <div className="grid gap-6 items-stretch md:grid-cols-2">

            <div className="overflow-hidden rounded-md h-full">
              <img
                src="/wte-2.png"
                alt="PESTLE panels"
                className="w-full h-full object-cover grayscale"
              />
            </div>

            <div>
              <h3 className="text-2xl md:text-4xl font-bold text-[#ffffff] mb-2">
                PESTLE Panels
              </h3>
              <p className="text-xl md:text-2xl  font-normal leading-relaxed text-[#ffffff]">
                From the who’s who of the corporate world, CIVIK 
                brings together thought leaders, changemakers, think
                tanks, and innovators for high-impact panel discussions 
                grounded in the PESTLE framework — Political, Economic,
                Social, Technological, Legal, and Environmental.
                These conversations offer a 360° view of civic challenges 
                and innovations, helping us connect the dots between <br/>
                policy, people, and progress.
              </p>
            </div>

          </div>

          {/* Karmic Corners */}
          <div className="grid gap-6 items-stretch md:grid-cols-2">

            <div className="order-2 md:order-1">
              <h3 className="text-2xl md:text-4xl font-bold text-[#ffffff] mb-2">
                Karmic Corners <br/> (QR + Credits)
              </h3>
              <p className="text-xl md:text-2xl  font-normal leading-relaxed text-[#ffffff]">
                Step into our interactive Karmic Corners, where civic <br/> action meets
                digital interaction. <br/>Scan QR codes to explore local initiatives, 
                take small <br/>actions for big impact, and earn Karma Credits as a <br/>
                token of your participation. <br/>It's our way of turning awareness 
                into action, because <br/>one meaningful click can drive real change.
              </p>
            </div>

            <div className="overflow-hidden rounded-md order-1 md:order-2 h-full">
              <img
                src="/wte-3.png"
                alt="Karmic Corners"
                className="w-full h-full object-cover grayscale"
              />
            </div>

          </div>

          {/* Civic Cafe */}
          <div className="grid gap-6 items-stretch md:grid-cols-2">

            <div className="overflow-hidden rounded-md h-full">
              <img
                src="/wte-4.png"
                alt="Civic Cafe"
                className="w-full h-full object-cover grayscale"
              />
            </div>

            <div>
              <h3 className="text-2xl md:text-4xl font-bold text-[#ffffff] mb-2">
                Civic Cafe
              </h3>
              <p className="text-xl md:text-2xl  font-normal leading-relaxed text-[#ffffff]">
                The Civic Cafe is your space to slow down, sip a coffee,
                and engage in authentic conversations. <br/>Whether it's a casual 
                dialogue, a spontaneous conversation, or a one on one chat 
                with fellow participants,<br/> this space is designed for 
                thoughtful connection and shared ideas. Pull up a chair, 
                your next big idea might just be brewing here.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default WhatToExpect;
