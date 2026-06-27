import { useEffect, useMemo, useState } from "react";

import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import { FaPhoneAlt } from "react-icons/fa";

import { outlets } from "../data/outlets";

// Brand SVG logo used inside the custom pin marker
import logoSvg from "../assets/logo.svg";

function formatTelHref(phone) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

// ── MapUpdater: flies to the selected outlet when it changes ─────────────────
function MapUpdater({ center }) {
  const map = useMap();

  useEffect(() => {
    map.flyTo(center, 15, { duration: 1.5 });
  }, [center[0], center[1]]); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
}

// ── MapBoundsInitializer: fits all outlets into view on first mount ───────────
function MapBoundsInitializer() {
  const map = useMap();

  useEffect(() => {
    if (outlets.length === 1) {
      map.setView([outlets[0].lat, outlets[0].lng], 15);
      return;
    }

    const bounds = L.latLngBounds(
      outlets.map((o) => [o.lat, o.lng])
    );

    map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
}

export default function Outlets() {
  const [selectedOutlet, setSelectedOutlet] = useState(outlets[0]);

  // ── Custom pin marker using brand SVG logo ──────────────────────────────────
  const markerIcon = useMemo(() => {
    return new L.DivIcon({
      className: "", // clear Leaflet's default white box styles
      html: `
        <div style="
          display: flex;
          flex-direction: column;
          align-items: center;
          filter: drop-shadow(0 4px 8px rgba(0,0,0,0.35));
        ">
          <!-- Circular logo avatar — cover fills the circle edge-to-edge -->
          <div style="
            width: 48px;
            height: 48px;
            border-radius: 50%;
            border: 2.5px solid #0FB4F5;
            overflow: hidden;
            box-shadow: 0 2px 6px rgba(0,0,0,0.2);
          ">
            <img
              src="${logoSvg}"
              alt="Cymbrellas"
              style="width: 100%; height: 100%; object-fit: cover; display: block;"
            />
          </div>
          <!-- Pin pointer triangle -->
          <div style="
            width: 0;
            height: 0;
            border-left: 8px solid transparent;
            border-right: 8px solid transparent;
            border-top: 12px solid #0FB4F5;
            margin-top: -1px;
          "></div>
        </div>
      `,
      iconAnchor: [24, 60],
      popupAnchor: [0, -62],
      iconSize: [48, 60],
    });
  }, []);

  return (
    <section
      id="outlets"
      className="bg-white pt-[88px] py-24 px-6"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block bg-[#0FB4F5] text-white px-5 py-2 rounded-full text-xs tracking-[0.35em] font-semibold shadow-[3px_3px_0px_#1D2740]">
            FRESH LOCATIONS
          </span>

          <h2 className="text-4xl font-bold mt-5">
            Our Outlets
          </h2>

          <p className="text-gray-500 mt-4 text-lg">
            Visit the nearest Cymbrellas outlet.
          </p>

          <div className="flex justify-center items-center gap-4 mt-8">
            <div className="w-16 h-1 bg-[#1D2740]" />
            <div className="w-5 h-5 rounded-full bg-orange-500 border-2 border-[#1D2740]" />
            <div className="w-3 h-3 rounded-full bg-[#0FB4F5] border border-[#1D2740]" />
            <div className="w-16 h-1 bg-[#1D2740]" />
          </div>
        </div>

        <div className="grid lg:grid-cols-[450px_minmax(0,0.9fr)] gap-6 lg:pl-6">

          {/* Left Panel - slider layout on mobile, scroll sidebar on desktop */}
          <div className="flex flex-row lg:flex-col gap-4 overflow-x-auto lg:overflow-y-auto max-h-[380px] lg:max-h-[580px] pr-2 pb-4 lg:pb-0 custom-scrollbar lg:space-y-4">

            {outlets.map((outlet) => (
              <div
                key={outlet.id}
                onClick={() => setSelectedOutlet(outlet)}
                className={`
                  border-[3px]
                  rounded-3xl
                  p-5
                  cursor-pointer
                  transition-all
                  duration-300
                  w-[290px]
                  sm:w-[360px]
                  shrink-0
                  lg:w-full
                  ${
                    selectedOutlet.id === outlet.id
                      ? "border-[#0FB4F5] bg-slate-50/50 shadow-xl"
                      : "border-gray-200 bg-white hover:border-[#0FB4F5]"
                  }
                `}
              >
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold">
                    {outlet.name}
                  </h3>

                  {selectedOutlet.id === outlet.id && (
                    <span className="bg-green-100 text-green-700 text-[10px] px-2.5 py-1 rounded-full">
                      ACTIVE
                    </span>
                  )}
                </div>

                <p className="mt-2 text-gray-600 text-sm">
                  {outlet.address}
                </p>

                <p className="mt-2 text-gray-700 text-sm">
                  {outlet.phone}
                </p>

                <p className="mt-2 text-gray-500 text-sm">
                  {outlet.timings}
                </p>

                <div className="flex flex-wrap gap-3 mt-4">
                  <a
                    href={formatTelHref(outlet.phone)}
                    onClick={(event) => event.stopPropagation()}
                    className="inline-flex items-center gap-2 bg-[#0FB4F5] text-white px-3.5 py-1.5 rounded-full text-xs border-2 border-[#1D2740]"
                  >
                    <FaPhoneAlt size={10} />
                    Call
                  </a>

                  <a
                    href={outlet.directions}
                    target="_blank"
                    rel="noreferrer"
                    className="border px-3.5 py-1.5 rounded-full text-xs"
                  >
                    Directions
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Map */}
          <div className="h-[580px] rounded-3xl overflow-hidden border border-gray-200">
            <MapContainer
              center={[outlets[0].lat, outlets[0].lng]}
              zoom={13}
              className="h-full w-full"
            >
              <TileLayer
                attribution="OpenStreetMap"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <MapBoundsInitializer />

              <MapUpdater
                center={[selectedOutlet.lat, selectedOutlet.lng]}
              />

              {outlets.map((outlet) => (
                <Marker
                  key={outlet.id}
                  position={[outlet.lat, outlet.lng]}
                  icon={markerIcon}
                  eventHandlers={{
                    click: () => setSelectedOutlet(outlet),
                  }}
                >
                  <Popup>
                    <strong>{outlet.name}</strong>
                    <br />
                    {outlet.address}
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
