export default function PrecisionPlaySoccerHomepage() {
  const camps = [
    {
      title: 'Montreal Showcase',
      location: 'Montreal, Quebec',
      date: 'June 23–26, 2026',
      duration: '4 Days',
      price: '$300',
    },
    {
      title: 'Moncton Showcase',
      location: 'Team NB 2026 - Spring Camp (TBC)',
      date: 'Tue Jun 30 2026 - Thu Jul 2 2026',
      duration: 'U14-16 Boys & Girls',
      price: 'Selected Players Only',
    },
  ]

  return (
    <div className="bg-white text-black min-h-screen font-sans">
      {/* Header */}
      <header className="w-full border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-xl bg-black flex items-center justify-center text-white font-black text-xl">
              PPS
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-wide">
                Precision Play Soccer
              </h1>
              <p className="text-sm text-gray-500">
                Elite North American Soccer Showcase
              </p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-10 text-sm font-medium">
            <a href="#home" className="hover:text-red-600 transition-colors">
              Homepage
            </a>
            <a href="#information" className="hover:text-red-600 transition-colors">
              Information
            </a>
            <a href="#tryouts" className="hover:text-red-600 transition-colors">
              Tryouts
            </a>
            <a href="#testimonial" className="hover:text-red-600 transition-colors">
              Testimonial
            </a>
            <a href="#registration" className="hover:text-red-600 transition-colors">
              Registration
            </a>
            <a href="#contact" className="hover:text-red-600 transition-colors">
              Contact Us
            </a>
          </nav>

          <button className="bg-red-600 hover:bg-red-700 transition-all text-white px-6 py-3 rounded-full text-sm font-semibold shadow-lg shadow-red-200">
            Register Now
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center"
      >
        {/* Poster Side */}
        <div className="flex justify-center lg:justify-start">
          <div className="relative w-[340px] h-[480px] rounded-[32px] overflow-hidden shadow-2xl border border-gray-200 bg-gradient-to-b from-black via-gray-900 to-red-700">
            <div className="absolute inset-0 bg-black/30"></div>

            <div className="relative z-10 p-8 flex flex-col justify-between h-full text-white">
              <div>
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-red-600 text-xs font-bold tracking-widest uppercase">
                  Elite Showcase
                </div>

                <h2 className="text-4xl font-black leading-tight mt-8">
                  North America’s Prestigious Soccer Tryout Camp
                </h2>
              </div>

              <div>
                <p className="text-sm text-gray-200 leading-relaxed mb-6">
                  Train with professional UEFA licensed coaches, showcase your
                  skills, and earn opportunities to be seen by European scouts.
                </p>

                <button className="w-full bg-white text-black py-4 rounded-full font-bold hover:scale-[1.02] transition-transform">
                  VIEW TRYOUTS
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Heading Side */}
        <div>
          <p className="uppercase tracking-[0.25em] text-red-600 font-bold text-sm mb-5">
            Trusted by ambitious players
          </p>

          <h1 className="text-5xl md:text-6xl leading-tight font-black tracking-tight mb-8">
            The Most Prestigious <span className="text-red-600">Soccer</span>{' '}
            Tryout Camp in North America Returns
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed max-w-xl mb-10">
            Precision Play Soccer provides elite-level showcase camps designed
            to help talented athletes improve, get evaluated professionally,
            and gain exposure to international scouting opportunities.
          </p>

          <div className="flex flex-wrap gap-5">
            <button className="bg-red-600 hover:bg-red-700 transition-all text-white px-8 py-4 rounded-full font-semibold shadow-lg shadow-red-200">
              Register Now
            </button>

            <button className="border border-black hover:bg-black hover:text-white transition-all px-8 py-4 rounded-full font-semibold">
              View Camps
            </button>
          </div>
        </div>
      </section>

      {/* Information Section */}
      <section id="information" className="bg-[#fafafa] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-16">
            <p className="text-red-600 uppercase tracking-[0.25em] font-bold text-sm mb-4">
              Information
            </p>
            <h2 className="text-4xl font-black mb-5">
              A Professional Pathway for Dedicated Players
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our showcase camps are designed to provide a professional football
              environment where players can train, compete, and gain valuable
              exposure.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-[28px] p-8 border border-gray-200 hover:-translate-y-2 transition-all shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-red-600 text-white flex items-center justify-center text-xl font-black mb-6">
                01
              </div>
              <h3 className="text-2xl font-bold mb-4">Join a Showcase Camp</h3>
              <p className="text-gray-600 leading-relaxed">
                Register for one of our elite showcase camps in North America.
                Train with professional coaches and demonstrate your abilities
                in a competitive environment.
              </p>
            </div>

            <div className="bg-white rounded-[28px] p-8 border border-gray-200 hover:-translate-y-2 transition-all shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-black text-white flex items-center justify-center text-xl font-black mb-6">
                02
              </div>
              <h3 className="text-2xl font-bold mb-4">Get Evaluated</h3>
              <p className="text-gray-600 leading-relaxed">
                Receive professional evaluations from UEFA licensed coaches.
                Get detailed performance feedback and personalized improvement
                recommendations.
              </p>
            </div>

            <div className="bg-white rounded-[28px] p-8 border border-gray-200 hover:-translate-y-2 transition-all shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-red-600 text-white flex items-center justify-center text-xl font-black mb-6">
                03
              </div>
              <h3 className="text-2xl font-bold mb-4">Get Scouted</h3>
              <p className="text-gray-600 leading-relaxed">
                Top performers receive exposure to our network of European club
                scouts and access to professional trial opportunities across
                Europe.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tryouts Section */}
      <section id="tryouts" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 mb-16">
            <div>
              <p className="text-red-600 uppercase tracking-[0.25em] font-bold text-sm mb-4">
                Upcoming Camps & Trials
              </p>
              <h2 className="text-4xl font-black mb-4">
                Secure Your Spot for the Next Elite Opportunity
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl leading-relaxed">
                Join one of our upcoming showcase camps and take your game to
                the next level with professional exposure.
              </p>
            </div>

            <button className="border border-black hover:bg-black hover:text-white transition-all px-7 py-4 rounded-full font-semibold w-fit">
              View All Events
            </button>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {camps.map((camp, index) => (
              <div
                key={index}
                className="rounded-[32px] border border-gray-200 p-10 hover:shadow-2xl transition-all bg-[#fafafa]"
              >
                <div className="flex items-center justify-between mb-8">
                  <span className="bg-red-100 text-red-600 text-sm font-bold px-4 py-2 rounded-full">
                    Elite Showcase
                  </span>

                  <span className="text-sm text-gray-500 font-medium">
                    {camp.duration}
                  </span>
                </div>

                <h3 className="text-3xl font-black mb-4">{camp.title}</h3>

                <div className="space-y-4 text-gray-600 text-lg">
                  <p>
                    <span className="font-bold text-black">Location:</span>{' '}
                    {camp.location}
                  </p>

                  <p>
                    <span className="font-bold text-black">Date:</span>{' '}
                    {camp.date}
                  </p>

                  <p>
                    <span className="font-bold text-black">Registration:</span>{' '}
                    {camp.price}
                  </p>
                </div>

                <button className="mt-10 bg-black hover:bg-red-600 transition-all text-white px-7 py-4 rounded-full font-semibold">
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section id="testimonial" className="bg-black py-24 text-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="bg-gradient-to-b from-red-600 to-black rounded-[36px] p-10 h-[500px] flex flex-col justify-between shadow-2xl">
            <div>
              <span className="uppercase tracking-[0.3em] text-sm font-bold text-red-100">
                Featured Athlete
              </span>

              <h3 className="text-5xl font-black leading-tight mt-6">
                Ilyan Belloui
              </h3>
            </div>

            <div>
              <p className="text-lg text-gray-200 leading-relaxed">
                Precision Play Soccer helped me understand the professional
                level required to compete internationally. The coaching,
                evaluation, and atmosphere were outstanding.
              </p>
            </div>
          </div>

          <div>
            <p className="text-red-500 uppercase tracking-[0.25em] font-bold text-sm mb-4">
              Testimonial
            </p>

            <h2 className="text-5xl font-black leading-tight mb-8">
              Proof That Hard Work Pays Off
            </h2>

            <div className="border-l-4 border-red-600 pl-8">
              <p className="text-2xl leading-relaxed text-gray-200 mb-8 italic">
                “This was more than a tryout. The evaluation was professional,
                honest, and helped me understand exactly where I stand and what
                I need to improve.”
              </p>

              <div>
                <h4 className="text-xl font-bold">Ilyan Belloui</h4>
                <p className="text-gray-400">Showcase Camp Participant</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registration */}
      <section id="registration" className="py-24 bg-[#fafafa]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-red-600 uppercase tracking-[0.25em] font-bold text-sm mb-4">
              Registration
            </p>

            <h2 className="text-5xl font-black mb-6">
              Preliminary Personal Information
            </h2>

            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Complete the form below to begin your registration process for
              the upcoming Precision Play Soccer showcase camp.
            </p>
          </div>

          <div className="bg-white rounded-[36px] border border-gray-200 p-10 md:p-14 shadow-sm">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-bold mb-3">
                  First & Last Name *
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-red-600"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-3">
                  Email Address *
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-red-600"
                />
              </div>
            </div>

            <div className="mt-8">
              <label className="block text-sm font-bold mb-3">
                Phone Number (International Format) *
              </label>
              <input
                type="text"
                placeholder="+1 234 567 890"
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-red-600"
              />
            </div>

            <p className="text-sm text-gray-500 mt-6">
              * Indicates required fields.
            </p>

            <button className="mt-10 bg-red-600 hover:bg-red-700 transition-all text-white px-10 py-5 rounded-full text-lg font-bold shadow-lg shadow-red-200">
              Continue To Payment
            </button>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-black rounded-[40px] p-12 md:p-16 text-white flex flex-col lg:flex-row justify-between gap-12 items-start lg:items-center">
            <div className="max-w-2xl">
              <p className="uppercase tracking-[0.25em] text-red-500 font-bold text-sm mb-5">
                Contact Us
              </p>

              <h2 className="text-5xl font-black leading-tight mb-6">
                Ready To Take The Next Step In Your Soccer Journey?
              </h2>

              <p className="text-gray-300 text-lg leading-relaxed">
                Contact Precision Play Soccer today and secure your place in one
                of North America’s most respected elite showcase programs.
              </p>
            </div>

            <div className="space-y-5 text-lg">
              <p>
                <span className="font-bold text-red-500">Email:</span>{' '}
                info@precisionplaysoccer.com
              </p>

              <p>
                <span className="font-bold text-red-500">Phone:</span>{' '}
                +1 (000) 000-0000
              </p>

              <button className="mt-6 bg-red-600 hover:bg-red-700 transition-all px-8 py-4 rounded-full font-semibold">
                Contact Our Team
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
