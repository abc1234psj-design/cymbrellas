/**
 * AdPopup.jsx
 *
 * Promotional advertisement popup for Cymbrella's The Bake Town.
 *
 * HOW TO MANAGE ADS
 * ─────────────────
 * 1. Drop any image into  /public/advertisements/
 * 2. Update the AD_IMAGE constant below to match the filename.
 * 3. To cycle through multiple ads add them to AD_IMAGES array and
 *    use the commented-out random-pick logic at the bottom of this file.
 *
 * The popup shows once per browsing session (sessionStorage flag).
 */

import { useEffect, useState, useCallback } from "react";
import "./AdPopup.css";

// ── Advertisement configuration ──────────────────────────────────────────────
//
// Single active ad — change filename to swap the promotion.
const AD_IMAGE = "/advertisements/ad-placeholder.png";
const AD_ALT   = "Cymbrella's The Bake Town — Special Promotional Offer";

// Optional: multiple ads — uncomment to pick one at random each session.
// const AD_IMAGES = [
//   "/advertisements/ad-diwali.webp",
//   "/advertisements/ad-christmas.webp",
//   "/advertisements/ad-summer.webp",
// ];
// const AD_IMAGE = AD_IMAGES[Math.floor(Math.random() * AD_IMAGES.length)];

// Session-storage key — prevents re-showing within the same browser tab session.
const SESSION_KEY = "cymbrellas_ad_shown";

// Delay (ms) before the popup appears after page load.
const SHOW_DELAY_MS = 1500;

// ── Component ─────────────────────────────────────────────────────────────────
export default function AdPopup() {
  const [visible, setVisible] = useState(false);   // overlay rendered
  const [animOut, setAnimOut] = useState(false);   // closing animation flag

  // Show once per session
  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) return;

    const timer = setTimeout(() => {
      setVisible(true);
      sessionStorage.setItem(SESSION_KEY, "true");
    }, SHOW_DELAY_MS);

    return () => clearTimeout(timer);
  }, []);

  // Close handler — triggers fade-out then unmounts
  const handleClose = useCallback(() => {
    setAnimOut(true);
    setTimeout(() => {
      setVisible(false);
      setAnimOut(false);
    }, 220); // matches CSS fade-out duration
  }, []);

  // Escape key support
  useEffect(() => {
    if (!visible) return;
    const onKey = (e) => { if (e.key === "Escape") handleClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [visible, handleClose]);

  // Prevent background scroll while popup is open
  useEffect(() => {
    if (visible) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [visible]);

  if (!visible) return null;

  return (
    /* ── Backdrop ────────────────────────────────────────────────────── */
    <div
      className={`ad-popup-backdrop${animOut ? " ad-popup-backdrop--out" : ""}`}
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Promotional advertisement"
    >
      {/* ── Card ──────────────────────────────────────────────────────── */}
      <div
        className={`ad-popup-card${animOut ? " ad-popup-card--out" : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          className="ad-popup-close"
          onClick={handleClose}
          aria-label="Close advertisement"
          title="Close"
        >
          &times;
        </button>

        {/* Advertisement image */}
        <div className="ad-popup-image-wrap">
          <img
            src={AD_IMAGE}
            alt={AD_ALT}
            className="ad-popup-image"
            draggable={false}
            loading="lazy"
          />
        </div>

        {/* Optional bottom CTA strip — remove if not needed */}
        <div className="ad-popup-footer">
          <span className="ad-popup-brand">Cymbrella's The Bake Town</span>
          <button
            className="ad-popup-cta"
            onClick={handleClose}
            aria-label="Continue to website"
          >
            Explore Now
          </button>
        </div>
      </div>
    </div>
  );
}
