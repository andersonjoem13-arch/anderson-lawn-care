import Image from "next/image";
import { Leaf } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative bg-forest text-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 rotate-12">
          <Leaf size={120} />
        </div>
        <div className="absolute bottom-10 right-10 -rotate-45">
          <Leaf size={80} />
        </div>
        <div className="absolute top-1/2 right-1/4 rotate-90">
          <Leaf size={60} />
        </div>
      </div>

      <div className="relative px-6 py-20 sm:py-28 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6 text-sm font-medium">
          <Leaf size={16} />
          Serving Rose Rock
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold leading-tight tracking-tight mb-4">
          Anderson
          <br />
          <span className="text-green-100">Lawn Care</span>
        </h1>

        <p className="text-lg text-green-100/80 mb-8 max-w-md mx-auto">
          Your neighbor in Rose Rock — providing quality mowing, edging, and
          cleanup you can count on.
        </p>

        <a
          href="#quote"
          className="inline-block bg-cta hover:bg-cta-hover text-white font-semibold text-lg px-8 py-4 rounded-full transition-colors shadow-lg shadow-orange-900/30 mb-10"
        >
          Get a Free Quote
        </a>

        {/* Showcase photo */}
        <div className="relative mx-auto max-w-2xl rounded-2xl overflow-hidden shadow-2xl shadow-black/40 border-2 border-white/10">
          <Image
            src="/yard.jpg"
            alt="Freshly maintained lawn in Rose Rock neighborhood"
            width={1200}
            height={800}
            priority
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}
