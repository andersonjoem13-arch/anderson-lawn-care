import { Scissors, TreePine, Wind } from "lucide-react";

const services = [
  {
    icon: Scissors,
    title: "Mow",
    description:
      "Clean, even cuts at the right height to keep your lawn looking sharp all season.",
  },
  {
    icon: TreePine,
    title: "Edge",
    description:
      "Crisp, defined lines along driveways, sidewalks, and flower beds.",
  },
  {
    icon: Wind,
    title: "Leaf Blow",
    description:
      "Thorough cleanup of clippings and debris so your yard looks spotless.",
  },
];

export default function Services() {
  return (
    <section className="px-6 py-16 sm:py-20 bg-green-50">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-forest mb-2">What We Do</h2>
        <p className="text-forest-light/70 mb-12">
          Simple, reliable lawn care — done right.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-green-100"
            >
              <div className="w-14 h-14 rounded-xl bg-green-100 flex items-center justify-center mx-auto mb-4">
                <service.icon size={28} className="text-green-700" />
              </div>
              <h3 className="text-xl font-semibold text-forest mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-forest-light/70 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
