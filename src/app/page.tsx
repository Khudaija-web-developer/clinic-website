export default function Home() {
  return (
    <main className="min-h-screen bg-white">

      {/* Navbar */}
      <nav className="bg-gradient-to-r from-blue-800 to-blue-600 text-white px-8 py-4 flex justify-between items-center shadow-lg sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <span className="text-3xl">🏥</span>
          <h1 className="text-2xl font-bold">Al-Shifa Clinic</h1>
        </div>
        <div className="flex gap-6 text-sm font-medium">
          <a href="#" className="hover:text-blue-200 transition">Home</a>
          <a href="#services" className="hover:text-blue-200 transition">Services</a>
          <a href="#doctors" className="hover:text-blue-200 transition">Doctors</a>
          <a href="#reviews" className="hover:text-blue-200 transition">Reviews</a>
          <a href="#contact" className="hover:text-blue-200 transition">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 text-white py-24 px-4 text-center">
        <p className="text-blue-200 text-sm font-semibold uppercase tracking-widest mb-3">Welcome to Al-Shifa Clinic</p>
        <h2 className="text-5xl font-extrabold mb-6 leading-tight">
          Your Health is <br/> Our Priority ❤️
        </h2>
        <p className="text-blue-100 text-lg mb-10 max-w-xl mx-auto">
          Expert medical care with compassion. Serving Karachi for over 15 years.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a href="#appointment" className="bg-white text-blue-800 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition shadow-lg">
            Book Appointment
          </a>
          <a href="#services" className="border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-blue-800 transition">
            Our Services
          </a>
        </div>
        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-6 max-w-2xl mx-auto">
          <div className="bg-white/10 rounded-2xl p-4">
            <p className="text-3xl font-bold">5000+</p>
            <p className="text-blue-200 text-sm">Happy Patients</p>
          </div>
          <div className="bg-white/10 rounded-2xl p-4">
            <p className="text-3xl font-bold">15+</p>
            <p className="text-blue-200 text-sm">Years Experience</p>
          </div>
          <div className="bg-white/10 rounded-2xl p-4">
            <p className="text-3xl font-bold">10+</p>
            <p className="text-blue-200 text-sm">Specialist Doctors</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-8 bg-gray-50">
        <div className="text-center mb-12">
          <p className="text-blue-600 font-semibold uppercase tracking-widest text-sm">What We Offer</p>
          <h3 className="text-4xl font-bold text-gray-800 mt-2">Our Services</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { icon: "❤️", title: "Cardiology", desc: "Heart health monitoring, ECG, Echo and treatment" },
            { icon: "🩺", title: "General Checkup", desc: "Complete health examination for all ages" },
            { icon: "🧪", title: "Lab Tests", desc: "Fast and accurate diagnostic tests available" },
            { icon: "👶", title: "Pediatrics", desc: "Specialized care for children and infants" },
            { icon: "🦷", title: "Dental Care", desc: "Complete dental services for the whole family" },
            { icon: "💊", title: "Pharmacy", desc: "In-house pharmacy with all medicines available" },
          ].map((s, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition hover:-translate-y-1">
              <div className="text-4xl mb-3">{s.icon}</div>
              <h4 className="text-xl font-bold text-gray-800 mb-2">{s.title}</h4>
              <p className="text-gray-500 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Doctors */}
      <section id="doctors" className="py-20 px-8 bg-white">
        <div className="text-center mb-12">
          <p className="text-blue-600 font-semibold uppercase tracking-widest text-sm">Meet The Team</p>
          <h3 className="text-4xl font-bold text-gray-800 mt-2">Our Doctors</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[
            { emoji: "👨‍⚕️", name: "Dr. Ahmed Khan", spec: "Cardiologist", qual: "MBBS, FCPS", exp: "10 years" },
            { emoji: "👩‍⚕️", name: "Dr. Sara Ali", spec: "General Physician", qual: "MBBS, MCPS", exp: "7 years" },
            { emoji: "👨‍⚕️", name: "Dr. Usman Raza", spec: "Pediatrician", qual: "MBBS, DCH", exp: "8 years" },
            { emoji: "👩‍⚕️", name: "Dr. Fatima Malik", spec: "Dentist", qual: "BDS, FCPS", exp: "5 years" },
          ].map((d, i) => (
            <div key={i} className="flex items-center gap-6 bg-blue-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
              <div className="text-6xl bg-white rounded-full w-20 h-20 flex items-center justify-center shadow">
                {d.emoji}
              </div>
              <div>
                <h4 className="text-xl font-bold text-blue-800">{d.name}</h4>
                <p className="text-blue-600 font-medium">{d.spec}</p>
                <p className="text-gray-500 text-sm">{d.qual} — {d.exp} experience</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-20 px-8 bg-gray-50">
        <div className="text-center mb-12">
          <p className="text-blue-600 font-semibold uppercase tracking-widest text-sm">Testimonials</p>
          <h3 className="text-4xl font-bold text-gray-800 mt-2">What Patients Say ⭐</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { name: "Ayesha Siddiqui", review: "Excellent service! Dr. Ahmed is very professional and caring. Highly recommended!", stars: 5 },
            { name: "Muhammad Asif", review: "Best clinic in Karachi. Staff is very cooperative and the facility is clean.", stars: 5 },
            { name: "Sana Khan", review: "Very fast lab results and affordable prices. Will definitely come back!", stars: 5 },
          ].map((r, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-md">
              <p className="text-yellow-400 text-xl mb-3">{"⭐".repeat(r.stars)}</p>
              <p className="text-gray-600 italic mb-4">"{r.review}"</p>
              <p className="font-bold text-gray-800">— {r.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Appointment */}
      <section id="appointment" className="py-20 px-8 bg-white">
        <div className="text-center mb-12">
          <p className="text-blue-600 font-semibold uppercase tracking-widest text-sm">Easy Booking</p>
          <h3 className="text-4xl font-bold text-gray-800 mt-2">Book an Appointment</h3>
        </div>
        <div className="max-w-lg mx-auto bg-blue-50 p-8 rounded-2xl shadow-lg">
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">Full Name</label>
            <input type="text" placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 bg-white"/>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
            <input type="text" placeholder="+92 300 0000000"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 bg-white"/>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">Select Doctor</label>
            <select className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 bg-white">
              <option>Dr. Ahmed Khan — Cardiologist</option>
              <option>Dr. Sara Ali — General Physician</option>
              <option>Dr. Usman Raza — Pediatrician</option>
              <option>Dr. Fatima Malik — Dentist</option>
            </select>
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2">Preferred Date</label>
            <input type="date"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 bg-white"/>
          </div>
          <button className="w-full bg-gradient-to-r from-blue-700 to-blue-500 text-white py-3 rounded-xl text-lg font-bold hover:opacity-90 transition shadow-lg">
            Book Appointment 📅
          </button>
        </div>
      </section>

      {/* Timing + Contact */}
      <section id="contact" className="py-20 px-8 bg-gradient-to-br from-blue-900 to-blue-700 text-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-3xl font-bold mb-6">📍 Find Us</h3>
            <p className="text-blue-200 mb-2">🏥 Al-Shifa Clinic, Block 5</p>
            <p className="text-blue-200 mb-2">Gulshan-e-Iqbal, Karachi</p>
            <p className="text-blue-200 mb-2">📞 +92 300 0000000</p>
            <p className="text-blue-200 mb-6">📧 info@alshifaclinic.com</p>
            <div className="bg-white/10 rounded-2xl p-4">
              <h4 className="font-bold text-lg mb-3">🕐 Clinic Timings</h4>
              <p className="text-blue-200">Monday – Saturday</p>
              <p className="text-white font-semibold">9:00 AM – 9:00 PM</p>
              <p className="text-blue-200 mt-2">Sunday</p>
              <p className="text-white font-semibold">10:00 AM – 2:00 PM</p>
            </div>
          </div>
          <div className="bg-white/10 rounded-2xl overflow-hidden h-72">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.5!2d67.0822!3d24.9215!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDU1JzE3LjQiTiA2N8KwMDQnNTYuMiJF!5e0!3m2!1sen!2spk!4v1234567890"
              width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy">
            </iframe>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-950 text-blue-300 text-center py-6 text-sm">
        <p>© 2026 Al-Shifa Clinic. All rights reserved. | Designed with ❤️ in Karachi</p>
      </footer>

    </main>
  )
}