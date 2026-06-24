import Link from "next/link";
import { templates } from "./templates";

export default function Campaigns() {
  return (
    <div className="min-h-screen bg-gray-50 px-6 lg:px-16 py-10">
      <h1 className="text-4xl font-bold mb-8">Select a Campaign</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {templates.map((template) => (
          <Link
            key={template.name}
            href={`/campaign/${template.name}`}
            className="bg-white rounded-xl shadow overflow-hidden hover:scale-105 transition"
          >
            <img
              src={template.image}
              alt={template.name}
              className="w-full h-72 object-contain bg-gray-100"
            />

            <div className="p-4 text-center font-semibold capitalize">
              {template.name}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
