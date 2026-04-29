export default function QuranAcademyClone() {
  const packages = [
    {
      title: 'Basic Plan',
      price: '$30',
      features: ['3 Classes / Week', '30 Minutes Class', 'Male & Female Tutors', 'Monthly Test'],
    },
    {
      title: 'Standard Plan',
      price: '$50',
      features: ['5 Classes / Week', '45 Minutes Class', '1-on-1 Sessions', 'Progress Reports'],
    },
    {
      title: 'Premium Plan',
      price: '$80',
      features: ['Daily Classes', '60 Minutes Class', 'Certified Tutors', '24/7 Support'],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-emerald-700 to-emerald-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold leading-tight mb-6">
              Learn Quran Online With Expert Tutors
            </h1>
            <p className="text-lg text-emerald-100 mb-8">
              Start your Quran learning journey with qualified male and female tutors from anywhere in the world.
            </p>
            <div className="flex gap-4 flex-wrap">
              <button className="bg-white text-emerald-800 px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition">
                Free Trial Class
              </button>
              <button className="border border-white px-6 py-3 rounded-2xl font-semibold hover:bg-white hover:text-emerald-800 transition">
                View Packages
              </button>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1200&auto=format&fit=crop"
              alt="Quran Learning"
              className="rounded-2xl w-full h-[400px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Why Choose Our Academy?</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
            We provide high-quality online Quran classes for kids and adults with experienced tutors, flexible schedules, and personalized learning plans.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-14">
            {[
              'Certified Quran Tutors',
              'Flexible Timings',
              'Affordable Packages',
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-lg border hover:-translate-y-2 transition"
              >
                <div className="text-5xl mb-4">📖</div>
                <h3 className="text-2xl font-semibold">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Our Packages</h2>
          <p className="text-gray-600 mb-14">
            Choose the perfect plan for your Quran learning journey.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className="border rounded-3xl p-8 shadow-xl hover:shadow-2xl transition bg-white"
              >
                <h3 className="text-3xl font-bold mb-4">{pkg.title}</h3>
                <div className="text-5xl font-extrabold text-emerald-700 mb-6">
                  {pkg.price}
                </div>

                <ul className="space-y-4 mb-8 text-left">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <span className="text-emerald-600">✔</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className="w-full bg-emerald-700 text-white py-3 rounded-2xl font-semibold hover:bg-emerald-800 transition">
                  Enroll Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-emerald-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">Student Reviews</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              'Excellent teachers and very professional academy.',
              'My kids improved Quran reading within weeks.',
              'Best online Quran classes with flexible timings.',
            ].map((review, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-lg"
              >
                <div className="text-yellow-500 text-2xl mb-4">★★★★★</div>
                <p className="text-gray-600">{review}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-emerald-800 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl font-bold mb-6">
            Start Your Free Quran Trial Today
          </h2>
          <p className="text-lg text-emerald-100 mb-8">
            Join thousands of students learning Quran online worldwide.
          </p>

          <button className="bg-white text-emerald-800 px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition">
            Book Free Trial
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-10 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Quran Academy</h3>
            <p>
              Professional online Quran learning platform for kids and adults.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>Home</li>
              <li>Courses</li>
              <li>Packages</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-white mb-4">Contact</h4>
            <p>Email: info@quranacademy.com</p>
            <p>WhatsApp: +92 300 0000000</p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
          © 2026 Quran Academy. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}
