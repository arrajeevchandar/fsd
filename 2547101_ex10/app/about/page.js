import Image from "next/image";

export default function About() {
  return (
    <div className="space-y-20">
      {/* Hero with banner image */}
      <section className="text-center space-y-6">
        <h1 className="text-5xl font-extrabold text-indigo-700">
          About <span className="text-pink-600">ERMS</span>
        </h1>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
          The Exam Result Management System (ERMS) makes academics less stressful
          and more transparent 🚀.
        </p>

        <div className="mx-auto max-w-3xl mt-10">
          <Image
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=80"
            alt="Students studying together"
            width={1200}
            height={600}
            className="rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* Why ERMS section with side image */}
      <section className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl font-bold text-purple-700 mb-6">
            Why ERMS? 💡
          </h2>
          <p className="text-gray-700 leading-relaxed">
            ERMS cuts down waiting lines, eliminates paper forms, and delivers
            results faster than ever. It’s built for the modern student.
          </p>
        </div>
        <Image
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1000&q=80"
          alt="Dashboard aesthetic"
          width={600}
          height={400}
          className="rounded-xl shadow-md"
        />
      </section>

      {/* Fun Facts with full-width image */}
      <section className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 rounded-2xl overflow-hidden shadow-xl">
        <Image
          src="https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?w=1600&q=80"
          alt="Campus aesthetic"
          fill
          className="object-cover opacity-40"
        />
        <div className="relative p-12 text-center text-white space-y-6">
          <h2 className="text-3xl font-extrabold">Fun Facts 🎉</h2>
          <p className="max-w-xl mx-auto leading-relaxed">
            Zero notice board runs, 24/7 availability, and infinite cups of ☕
            fueling our developers.
          </p>
        </div>
      </section>
    </div>
  );
}
