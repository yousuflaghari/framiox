"use client";

import { useState, useRef } from "react";
import { toPng } from "html-to-image";
import { templates } from "../templates";

const CampaignPage = ({ params }) => {
  const [name, setName] = useState("");
  const [preview, setPreview] = useState(null);
  const [scale, setScale] = useState(1);

  const posterRef = useRef(null);

  const currentTemplate =
    templates.find((t) => t.name === params.slug) || templates[0];

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      setPreview(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const zoomIn = () => {
    setScale((prev) => Math.min(prev + 0.1, 3));
  };

  const zoomOut = () => {
    setScale((prev) => Math.max(prev - 0.1, 0.5));
  };

  const downloadPoster = async () => {
    if (!posterRef.current) return;

    try {
      const dataUrl = await toPng(posterRef.current);

      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `${params.slug}-poster.png`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 lg:px-16 py-10">
      <h1 className="text-4xl font-bold text-gray-900">
        Campaign:{" "}
        <span className="text-green-600 capitalize">{params.slug}</span>
      </h1>

      <p className="mt-3 text-gray-600">
        Fill your details and generate your personalized poster.
      </p>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Form */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-bold mb-4">Your Details</h2>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-3 w-full rounded mb-4"
          />

          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
            className="border p-3 w-full rounded"
          />

          <button
            onClick={downloadPoster}
            className="mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl w-full font-semibold"
          >
            Download Poster
          </button>
        </div>

        {/* Preview */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-bold mb-4">Live Preview</h2>

          <div
            ref={posterRef}
            className="relative w-full h-[500px] border rounded-xl overflow-hidden bg-gray-100"
          >
            {/* Template */}
            <img
              src={currentTemplate.image}
              alt="Template"
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* User Photo */}
            {preview && (
              <div
                className="absolute rounded-full overflow-hidden border-4 border-white -translate-x-1/2 -translate-y-1/2 group"
                style={{
                  top: currentTemplate.photoTop,
                  left: currentTemplate.photoLeft,
                  width: `${currentTemplate.photoWidth}px`,
                  height: `${currentTemplate.photoHeight}px`,
                }}
              >
                <img
                  src={preview}
                  alt="User"
                  className="w-full h-full object-cover"
                  style={{
                    transform: `scale(${scale})`,
                  }}
                />

                <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition">
                  <button
                    onClick={zoomIn}
                    className="bg-black/70 text-white px-3 py-1 rounded"
                  >
                    +
                  </button>

                  <button
                    onClick={zoomOut}
                    className="bg-black/70 text-white px-3 py-1 rounded"
                  >
                    -
                  </button>
                </div>
              </div>
            )}

            {/* Name */}
            {name && (
              <div
                className="absolute left-1/2 -translate-x-1/2"
                style={{
                  bottom: currentTemplate.nameBottom,
                }}
              >
                <h2 className="text-2xl font-bold text-white text-center drop-shadow-lg">
                  {name}
                </h2>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignPage;
