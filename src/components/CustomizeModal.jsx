import { useState } from "react";
import { FaWhatsapp, FaPaperclip } from "react-icons/fa";
import { outlets as outletData } from "../data/outlets";

const occasions = [
  "Birthday",
  "Anniversary",
  "Engagement",
  "Baby Shower",
  "Wedding",
  "Corporate Event",
  "Other",
];

const flavours = [
  "Pineapple",
  "Blue Berry",
  "Butterscotch",
  "White Forest",
  "Black Forest",
  "German Forest",
  "Kasata",
  "Tender Coconut",
  "Vanilla",
  "Mava Chocolate",
  "Strawberry",
  "Mango",
  "Gulkand",
  "Rasmalai",
  "Marble Chocolate",
  "Rich Chocolate",
  "Badam Malai",
  "Crunch Chocolate",
  "Hazelnut Chocolate",
  "Choco Chips",
  "Rabadi",
  "Malai Kulfi",
  "Kesar Pista",
  "Alphonso Mango",
  "Beverian Chocolate",
  "Faluda",
  "Vancho Chocolate",
  "Almond Malai Pista",
  "Vergian Chocolate",
  "Cym Banana",
  "Cymbrellas",
  "Dark Chocolate",
  "Red Velvet - Heart",
  "Red Velvet",
  "Rose Gulab Jamun",
  "Kaju Malai",
  "Swiss Almond",
  "Oreo",
  "Fruit Forest",
  "Nutella",
  "Biscoff",
  "kikat",
  "Other",
];

const weights = [
  "0.5 Kg",
  "1 Kg",
  "1.5 Kg",
  "2 Kg",
  "3 Kg",
  "4 Kg+",
];

function formatWhatsAppNumber(phone) {
  return phone.replace(/[^\d]/g, "");
}

function buildEnquiryMessage(formData, outletName) {
  const lines = ["CUSTOM CAKE ENQUIRY", ""];

  const entries = [
    ["Outlet", outletName],
    ["Name", formData.name],
    ["Phone", formData.phone],
    ["Occasion", formData.occasion],
    ["Flavour", formData.flavour],
    ["Weight", formData.weight],
    ["Date", formData.date],
    ["Description", formData.description],
  ];

  entries.forEach(([label, value]) => {
    if (value) {
      lines.push(`${label}: ${value}`);
    }
  });

  if (formData.image) {
    lines.push("");
    lines.push(`📎 Attached File: ${formData.image.name}`);
    lines.push("(Please attach your reference image manually using the attachment icon in this chat)");
  }

  return lines.join("\n");
}

export default function CustomizeModal({
  isOpen,
  onClose,
}) {
  const fileInputId = "customize-file-input";
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    occasion: "",
    flavour: "",
    weight: "",
    date: "",
    outlet: "",
    description: "",
    image: null,
  });
  const [showRedirectNotice, setShowRedirectNotice] = useState(false);

  const handleClose = () => {
    setShowRedirectNotice(false);
    onClose();
  };

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleWhatsApp = () => {
    const selectedOutlet = outletData.find(
      (item) => item.name === formData.outlet
    );

    if (!selectedOutlet) {
      window.alert("Please select an outlet first.");
      return;
    }

    const outletNumber =
      selectedOutlet.whatsapp || selectedOutlet.phone;
    const cleanNumber = formatWhatsAppNumber(outletNumber);
    const message = buildEnquiryMessage(
      formData,
      selectedOutlet.name
    );

    window.open(
      `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
        message
      )}`,
      "_blank",
      "noopener,noreferrer"
    );

    if (formData.image) {
      setShowRedirectNotice(true);
    } else {
      handleClose();
    }
  };

  if (showRedirectNotice) {
    return (
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-md z-[1100] flex items-center justify-center p-4"
        onClick={handleClose}
      >
        <div
          className="bg-white w-full max-w-md rounded-3xl p-8 max-h-[90vh] overflow-y-auto text-center relative border border-gray-100 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-center gap-6 mb-6">
            <div className="w-16 h-16 bg-green-50 text-green-500 rounded-full flex items-center justify-center shadow-inner">
              <FaWhatsapp size={36} />
            </div>
            <div className="w-16 h-16 bg-blue-50 text-[#0FB4F5] rounded-full flex items-center justify-center shadow-inner animate-pulse">
              <FaPaperclip size={28} />
            </div>
          </div>

          <h3 className="text-2xl font-extrabold text-gray-800 mb-3">
            Redirecting to WhatsApp...
          </h3>

          <p className="text-gray-600 text-sm mb-6 leading-relaxed">
            We have pre-filled your enquiry details. Since WhatsApp doesn't support automatic file uploads, please perform this step next:
          </p>

          <div className="bg-yellow-50 border-2 border-yellow-100 rounded-2xl p-5 text-left mb-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-yellow-400"></div>
            <p className="text-sm font-semibold text-yellow-800 flex items-start gap-2">
              <span className="text-lg">📎</span>
              <span>
                Please attach your reference image manually using the attachment icon (plus or paperclip) in the WhatsApp chat window.
              </span>
            </p>
            {formData.image && (
              <div className="mt-3 text-xs text-gray-500 border-t border-yellow-200/60 pt-3 flex items-center justify-between">
                <span>Selected File:</span>
                <strong className="truncate max-w-[180px] text-gray-700 bg-white px-2 py-0.5 rounded border border-gray-100">
                  {formData.image.name}
                </strong>
              </div>
            )}
          </div>

          <button
            onClick={handleClose}
            className="w-full bg-[#0FB4F5] hover:bg-[#0d99d2] text-white font-bold py-3.5 px-6 rounded-full transition-all shadow-md active:scale-95 cursor-pointer"
          >
            Got it, Close Modal
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-md z-[1100] flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div
        className="bg-white w-full max-w-2xl rounded-3xl p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-3xl font-bold mb-8">
          Customize Your Cake
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            className="border-2 border-[#0FB4F5] rounded-xl p-3 outline-none"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <select
            name="occasion"
            value={formData.occasion}
            onChange={handleChange}
            className="border rounded-xl p-3"
          >
            <option value="">Select Occasion</option>

            {occasions.map((item) => (
              <option key={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            name="flavour"
            value={formData.flavour}
            onChange={handleChange}
            className="border rounded-xl p-3"
          >
            <option value="">Cake Flavour</option>

            {flavours.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            name="weight"
            value={formData.weight}
            onChange={handleChange}
            className="border rounded-xl p-3"
          >
            <option value="">Cake Weight</option>

            {weights.map((item) => (
              <option key={item}>
                {item}
              </option>
            ))}
          </select>

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <select
            name="outlet"
            value={formData.outlet}
            onChange={handleChange}
            className="border rounded-xl p-3"
          >
            <option value="">Select Outlet</option>

            {outletData.map((item) => (
              <option key={item}>
                {item.name}
              </option>
            ))}
          </select>

        </div>

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe your cake..."
          rows={5}
          className="border rounded-xl p-3 w-full mt-4"
        />

        <div className="mt-4 flex items-center gap-4 flex-wrap">
          <input
            id={fileInputId}
            type="file"
            accept="image/*,.pdf"
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                image: e.target.files?.[0] || null,
              }))
            }
            className="sr-only"
          />

          <label
            htmlFor={fileInputId}
            className="inline-flex cursor-pointer items-center justify-center rounded-full border-2 border-[#0FB4F5] bg-white px-6 py-3 font-semibold text-[#0FB4F5] transition-all hover:bg-[#0FB4F5] hover:text-white"
          >
            Choose File
          </label>

          <span className="text-sm text-gray-600">
            {formData.image ? formData.image.name : "No file chosen"}
          </span>
        </div>

        <p className="mt-2 text-xs text-gray-500">
          Note: WhatsApp does not support direct file attachments. Please attach your image manually once the chat opens.
        </p>

        <div className="flex gap-4 mt-8">
          <button
            onClick={handleWhatsApp}
            className="bg-[#0FB4F5] text-white px-6 py-3 rounded-full"
          >
            Send via WhatsApp
          </button>

          <button
            onClick={handleClose}
            className="border px-6 py-3 rounded-full"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
