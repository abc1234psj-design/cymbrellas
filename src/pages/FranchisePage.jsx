import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaStore, FaArrowLeft, FaWhatsapp } from "react-icons/fa";
import Reveal from "../components/Reveal";

// ── Configure owner WhatsApp number here (country code + number, no + or spaces)
const OWNER_WHATSAPP = "918600650192"; // TODO: Replace with actual number

const PROPERTY_OPTIONS = [
  "Owned",
  "Rented",
  "Looking for Property",
];

const INITIAL_FORM = {
  fullName: "",
  mobile: "",
  email: "",
  propertyType: "",
  shopName: "",
  pincode: "",
  state: "",
  city: "",
  currentAddress: "",
  proposedLocation: "",
  carpetArea: "",
  notes: "",
};

export default function FranchisePage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // ── Field change handler ────────────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // ── Validation ──────────────────────────────────────────────────────────────
  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required.";
    if (!form.mobile.trim()) {
      e.mobile = "Mobile number is required.";
    } else if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) {
      e.mobile = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!form.email.trim()) {
      e.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      e.email = "Enter a valid email address.";
    }
    if (!form.propertyType) e.propertyType = "Please select a property type.";
    if (!form.shopName.trim()) e.shopName = "Shop name is required.";
    if (!form.pincode.trim()) {
      e.pincode = "Pincode is required.";
    } else if (!/^\d{6}$/.test(form.pincode.trim())) {
      e.pincode = "Enter a valid 6-digit pincode.";
    }
    if (!form.state.trim()) e.state = "State is required.";
    if (!form.city.trim()) e.city = "City / Town is required.";
    if (!form.currentAddress.trim()) e.currentAddress = "Current address is required.";
    if (!form.proposedLocation.trim()) e.proposedLocation = "Proposed shop location is required.";
    return e;
  };

  // ── Submit → WhatsApp redirect ──────────────────────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorEl = document.querySelector("[data-error='true']");
      if (firstErrorEl) firstErrorEl.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setSubmitting(true);

    const message = [
      "🏪 *FRANCHISE ENQUIRY*",
      "",
      `👤 *Name:* ${form.fullName}`,
      `📞 *Mobile:* ${form.mobile}`,
      `✉️ *Email:* ${form.email}`,
      `🏠 *Property Type:* ${form.propertyType}`,
      `🏪 *Shop Name:* ${form.shopName}`,
      `📮 *Pincode:* ${form.pincode}`,
      `🗺️ *State:* ${form.state}`,
      `🏙️ *City:* ${form.city}`,
      `📍 *Current Address:* ${form.currentAddress}`,
      `📌 *Proposed Shop Location:* ${form.proposedLocation}`,
      form.carpetArea ? `📐 *Carpet Area:* ${form.carpetArea} sq.ft` : null,
      form.notes ? `📝 *Notes:* ${form.notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const encoded = encodeURIComponent(message);
    const waUrl = `https://wa.me/${OWNER_WHATSAPP}?text=${encoded}`;

    setTimeout(() => {
      setSubmitted(true);
      setTimeout(() => {
        window.open(waUrl, "_blank");
        setSubmitting(false);
      }, 1200);
    }, 600);
  };

  // ── Shared input class builder ──────────────────────────────────────────────
  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-2xl border-2 text-sm outline-none transition-all duration-200 bg-white ${
      errors[field]
        ? "border-red-400 focus:border-red-500"
        : "border-gray-200 focus:border-[#0FB4F5]"
    }`;

  return (
    <div className="min-h-screen bg-[#f8fbff]">

      {/* ── Hero Banner ───────────────────────────────────────────────────────── */}
      <div className="bg-[#0FB4F5] pt-[88px]">
        <div className="max-w-[1280px] mx-auto px-6 py-14">

          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-[#1D2740]/80 hover:text-[#1D2740] text-sm mb-8 transition-colors font-medium"
          >
            <FaArrowLeft size={12} /> Back
          </button>

          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-3xl border-2 border-[#1D2740]/20 flex items-center justify-center bg-[#1D2740]/10">
              <FaStore size={28} className="text-[#1D2740]" />
            </div>
            <div>
              <p className="text-orange-500 text-xs tracking-[0.3em] font-semibold uppercase">
                Cymbrellas
              </p>
              <h1 className="text-3xl md:text-4xl font-bold text-[#1D2740] mt-1">
                Franchise Application
              </h1>
            </div>
          </div>

          <p className="text-[#1D2740]/80 mt-5 max-w-2xl leading-relaxed font-medium">
            Run a standalone, high-footfall flagship retail store powered fully by
            pre-crafted ingredients, training, and operational support systems.
          </p>

          <div className="flex items-center gap-4 mt-8">
            <div className="w-14 h-1 bg-[#1D2740]/30" />
            <div className="w-4 h-4 rounded-full bg-orange-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#0A1B4D]" />
            <div className="w-14 h-1 bg-[#1D2740]/30" />
          </div>
        </div>
      </div>

      {/* ── Form Card ─────────────────────────────────────────────────────────── */}
      <Reveal className="max-w-[860px] mx-auto px-6 py-14">
        <div className="relative">

          {/* Offset shadow — orange to match Franchise card on homepage */}
          <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[32px] bg-orange-500" />

          <div className="relative bg-white border-4 border-[#1D2740] rounded-[32px] p-8 md:p-12">

            <h2 className="text-xl font-bold text-[#0A1B4D] mb-1">
              Franchise Application Form
            </h2>
            <p className="text-gray-500 text-sm mb-8">
              Fill in the details below. We'll reach out via WhatsApp to discuss further.
            </p>

            {submitted && (
              <div className="mb-6 flex items-center gap-3 bg-green-50 border-2 border-green-400 rounded-2xl px-5 py-4">
                <FaWhatsapp className="text-green-500 shrink-0" size={20} />
                <p className="text-green-700 text-sm font-medium">
                  Details ready! Redirecting you to WhatsApp…
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-6">

              {/* ── Full Name + Mobile ─────────────────────────────────────── */}
              <div className="grid md:grid-cols-2 gap-5">
                <div data-error={!!errors.fullName}>
                  <label className="block text-sm font-semibold text-[#1D2740] mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={inputClass("fullName")}
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div data-error={!!errors.mobile}>
                  <label className="block text-sm font-semibold text-[#1D2740] mb-1.5">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="mobile"
                    value={form.mobile}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    className={inputClass("mobile")}
                  />
                  {errors.mobile && (
                    <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>
                  )}
                </div>
              </div>

              {/* ── Email + Property Type ──────────────────────────────────── */}
              <div className="grid md:grid-cols-2 gap-5">
                <div data-error={!!errors.email}>
                  <label className="block text-sm font-semibold text-[#1D2740] mb-1.5">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClass("email")}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                  )}
                </div>

                <div data-error={!!errors.propertyType}>
                  <label className="block text-sm font-semibold text-[#1D2740] mb-1.5">
                    Property Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="propertyType"
                    value={form.propertyType}
                    onChange={handleChange}
                    className={inputClass("propertyType")}
                  >
                    <option value="">Select property type</option>
                    {PROPERTY_OPTIONS.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                  {errors.propertyType && (
                    <p className="text-red-500 text-xs mt-1">{errors.propertyType}</p>
                  )}
                </div>
              </div>

              {/* ── Shop Name + Pincode ────────────────────────────────────── */}
              <div className="grid md:grid-cols-2 gap-5">
                <div data-error={!!errors.shopName}>
                  <label className="block text-sm font-semibold text-[#1D2740] mb-1.5">
                    Shop Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="shopName"
                    value={form.shopName}
                    onChange={handleChange}
                    placeholder="Your proposed shop name"
                    className={inputClass("shopName")}
                  />
                  {errors.shopName && (
                    <p className="text-red-500 text-xs mt-1">{errors.shopName}</p>
                  )}
                </div>

                <div data-error={!!errors.pincode}>
                  <label className="block text-sm font-semibold text-[#1D2740] mb-1.5">
                    Pincode <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="pincode"
                    value={form.pincode}
                    onChange={handleChange}
                    placeholder="6-digit pincode"
                    maxLength={6}
                    className={inputClass("pincode")}
                  />
                  {errors.pincode && (
                    <p className="text-red-500 text-xs mt-1">{errors.pincode}</p>
                  )}
                </div>
              </div>

              {/* ── State + City ───────────────────────────────────────────── */}
              <div className="grid md:grid-cols-2 gap-5">
                <div data-error={!!errors.state}>
                  <label className="block text-sm font-semibold text-[#1D2740] mb-1.5">
                    State <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    placeholder="e.g. Maharashtra"
                    className={inputClass("state")}
                  />
                  {errors.state && (
                    <p className="text-red-500 text-xs mt-1">{errors.state}</p>
                  )}
                </div>

                <div data-error={!!errors.city}>
                  <label className="block text-sm font-semibold text-[#1D2740] mb-1.5">
                    City / Town <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="e.g. Nashik"
                    className={inputClass("city")}
                  />
                  {errors.city && (
                    <p className="text-red-500 text-xs mt-1">{errors.city}</p>
                  )}
                </div>
              </div>



              {/* ── Current Address ────────────────────────────────────────── */}
              <div data-error={!!errors.currentAddress}>
                <label className="block text-sm font-semibold text-[#1D2740] mb-1.5">
                  Current Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="currentAddress"
                  value={form.currentAddress}
                  onChange={handleChange}
                  placeholder="Your full current address"
                  rows={3}
                  className={`${inputClass("currentAddress")} resize-none`}
                />
                {errors.currentAddress && (
                  <p className="text-red-500 text-xs mt-1">{errors.currentAddress}</p>
                )}
              </div>

              {/* ── Proposed Shop Location ─────────────────────────────────── */}
              <div data-error={!!errors.proposedLocation}>
                <label className="block text-sm font-semibold text-[#1D2740] mb-1.5">
                  Proposed Shop Location <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="proposedLocation"
                  value={form.proposedLocation}
                  onChange={handleChange}
                  placeholder="Street / area / locality for the shop"
                  className={inputClass("proposedLocation")}
                />
                {errors.proposedLocation && (
                  <p className="text-red-500 text-xs mt-1">{errors.proposedLocation}</p>
                )}
              </div>

              {/* ── Carpet Area ────────────────────────────────────────────── */}
              <div>
                <label className="block text-sm font-semibold text-[#1D2740] mb-1.5">
                  Carpet Area (sq.ft) <span className="text-gray-400 font-normal">— optional</span>
                </label>
                <input
                  type="number"
                  name="carpetArea"
                  value={form.carpetArea}
                  onChange={handleChange}
                  placeholder="e.g. 300"
                  min={0}
                  className={inputClass("carpetArea")}
                />
              </div>



              {/* ── Additional Notes ────────────────────────────────────────── */}
              <div>
                <label className="block text-sm font-semibold text-[#1D2740] mb-1.5">
                  Additional Notes
                </label>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Any additional information you'd like to share (optional)"
                  rows={3}
                  className={`${inputClass("notes")} resize-none`}
                />
              </div>

              {/* ── Submit ──────────────────────────────────────────────────── */}
              <button
                type="submit"
                disabled={submitting}
                className="
                  w-full
                  bg-orange-500
                  text-white
                  py-4
                  rounded-2xl
                  font-bold
                  text-sm
                  border-4
                  border-[#1D2740]
                  shadow-[4px_4px_0px_#1D2740]
                  hover:translate-x-[2px]
                  hover:translate-y-[2px]
                  hover:shadow-none
                  transition-all
                  disabled:opacity-70
                  disabled:cursor-not-allowed
                  disabled:translate-x-0
                  disabled:translate-y-0
                  disabled:shadow-[4px_4px_0px_#1D2740]
                  flex items-center justify-center gap-2
                "
              >
                {submitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <FaWhatsapp size={16} />
                    Submit Franchise Request
                  </>
                )}
              </button>

              <p className="text-center text-gray-400 text-xs mt-2">
                Your details will be sent securely via WhatsApp.
              </p>
            </form>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
