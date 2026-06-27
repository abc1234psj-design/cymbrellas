import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

// ── Owner image — place owner.jpg in src/assets/ ─────────────────────────────
// Vite will resolve this at build time. If the file doesn't exist yet,
// the fallback portrait placeholder is shown instead.
let ownerImg = null;
try {
  const modules = import.meta.glob("../assets/owner.{jpg,jpeg,png,webp}", {
    eager: true,
    import: "default",
  });
  const keys = Object.keys(modules);
  if (keys.length > 0) ownerImg = modules[keys[0]];
} catch {
  ownerImg = null;
}

// ── Content — fill in when ready ─────────────────────────────────────────────
const CONTENT = {
  mar: {
    founderName: "Mr. Ketan Pawar", // e.g. "संस्थापकाचे नाव"
    title: "गावातून सुरू झालेला प्रवास ते शेकडो कुटुंबांच्या आयुष्यात गोडवा निर्माण करणारे उद्योजक – केतन पवार",       // Marathi title — leave empty for now
    body: `माझे नाव केतन पवार. माझे मूळ गाव गोंदेगाव, ता. सोयगाव, जि. छत्रपती संभाजीनगर आहे. ग्रामीण भागात वाढत असताना मोठी स्वप्ने पाहिली. त्यानंतर धुळे येथे डिप्लोमा इन सिव्हिल इंजिनिअरिंग पूर्ण केले आणि मुंबई तसेच पुणे येथे जवळपास 8 ते 9 वर्षे नोकरी केली.
नोकरीमुळे अनुभव आणि आर्थिक स्थैर्य मिळाले, परंतु मनाला समाधान मिळत नव्हते. स्वतःचे काहीतरी निर्माण करायचे, रोजगार निर्माण करायचा आणि मराठी माणसासाठी परवडणाऱ्या दरात उत्कृष्ट दर्जाचे केक्स उपलब्ध करून द्यायचे, ही जिद्द कायम मनात होती.
याच ध्यासातून सप्टेंबर 2019 मध्ये नाशिक येथे  "Cymbrellas Cake Brand" ची स्थापना झाली. सुरुवातीच्या काळात अनेक अडचणी, स्पर्धा आणि आव्हाने होती. परंतु गुणवत्तेवरचा विश्वास, स्वच्छतेबाबतची कटाक्षाने घेतलेली काळजी आणि ग्राहकांप्रती असलेली प्रामाणिकता यामुळे Cymbrellas ने अल्पावधीतच ग्राहकांच्या मनात स्थान निर्माण केले.
आज अत्यंत अभिमानाने सांगावेसे वाटते की, नाशिक आणि सुरत येथे Cymbrellas चे 23 ते 25 फ्रँचायझी आउटलेट्स यशस्वीरित्या कार्यरत आहेत. मात्र माझ्यासाठी हे यश केवळ व्यवसायाच्या वाढीपुरते मर्यादित नाही.
मी फक्त स्वतःसाठी ब्रँड उभा केला नाही, तर माझ्या स्वतःच्या कुटुंबातील 7 ते 8 कुटुंबांना व्यवसायाच्या माध्यमातून स्वावलंबी होण्याची संधी दिली आहे. आज ते स्वतःचा व्यवसाय यशस्वीरित्या चालवत आहेत. तसेच Cymbrellas Brand मुळे 100 ते 125 पेक्षा अधिक लोकांना प्रत्यक्ष व अप्रत्यक्ष रोजगार मिळाला असून अनेक कुटुंबांचा उदरनिर्वाह या व्यवसायावर अवलंबून आहे.
माझ्या या उद्योजकीय प्रवासाची आणि सामाजिक योगदानाची दखल विविध प्रतिष्ठित संस्थांनी घेतली. मला "महाराष्ट्र उद्योग रत्न", "Hall of Fame", "जिद्द की कहानी", "Outstanding Achievement – 49 Under 40 in North Maharashtra" यांसारखे मानाचे पुरस्कार प्राप्त झाले आहेत. तसेच नाशिकमधील 9 News Channel च्या वतीने प्रदान करण्यात आलेला "गोदा सन्मान" हा पुरस्कारही मिळाला आहे. या सन्मानांनी माझी जबाबदारी आणखी वाढवली असून अधिक गुणवत्तापूर्ण काम करण्याची प्रेरणा दिली आहे.
आज Cymbrellas हा केवळ केक ब्रँड नसून जिद्द, मेहनत, गुणवत्ता आणि रोजगारनिर्मितीचे प्रतीक बनला आहे. एका छोट्याशा गावातून सुरू झालेला प्रवास आज शेकडो कुटुंबांच्या चेहऱ्यावर आनंद निर्माण करत आहे.
माझा विश्वास आहे की,
"यश हे स्वतः मोठे होण्यात नसते, तर आपल्या यशामुळे इतरांना मोठे करण्यामध्ये असते."
गोंदेगावच्या मातीपासून सुरू झालेला हा प्रवास आज महाराष्ट्रातील हजारो ग्राहकांच्या विश्वासापर्यंत पोहोचला आहे. पुढील काळातही Affordable Price मध्ये Premium Quality Cake प्रत्येक ग्राहकापर्यंत पोहोचवत अधिकाधिक रोजगार निर्माण करणे आणि मराठी उद्योजकतेचा झेंडा उंचावणे, हेच माझे ध्येय आहे.
एक ओळीत माझी ओळख
"सिव्हिल इंजिनिअर ते यशस्वी उद्योजक... स्वतःचा ब्रँड उभा करताना शेकडो कुटुंबांच्या आयुष्यात गोडवा आणि रोजगार निर्माण करणारा प्रवास म्हणजे केतन पवार आणि Cymbrellas." 🎂🏆✨
— केतन पवार
Founder & Managing Director, Cymbrellas Cake Brand`,        // Marathi story body — leave empty for now
  },
  eng: {
    founderName: "Mr. Ketan Pawar", // e.g. "Founder Name"
    title: "From a Small Village to an Entrepreneur Bringing Sweetness to Hundreds of Families – Ketan Pawar",       // English title — leave empty for now
    body: `My name is Ketan Pawar, and I belong to Gondegaon, Taluka Soygaon, District Chhatrapati Sambhajinagar. Growing up in a rural area, I always dreamed big. I later completed my Diploma in Civil Engineering in Dhule and worked in Mumbai and Pune for nearly 8 to 9 years.
My job provided valuable experience and financial stability, but it never gave me true satisfaction. I always had a strong desire to build something of my own, create employment opportunities, and make high-quality cakes available to people at affordable prices.
Driven by this vision, I founded Cymbrellas Cake Brand in Nashik in September 2019. The initial phase was filled with challenges, competition, and uncertainties. However, through an unwavering commitment to quality, strict hygiene standards, and honesty toward customers, Cymbrellas quickly earned a special place in people's hearts.
Today, I am proud to say that 23 to 25 Cymbrellas franchise outlets are successfully operating across Nashik and Surat. However, for me, success is not measured solely by business growth.
I did not build this brand only for myself. Through this business, I have been able to provide opportunities for 7 to 8 families within my own family circle to become self-reliant entrepreneurs. Today, they are successfully running their own businesses. In addition, the Cymbrellas brand has generated direct and indirect employment for more than 100 to 125 people, supporting the livelihoods of many families.
My entrepreneurial journey and social contribution have been recognized by various prestigious organizations. I have been honored with awards such as “Maharashtra Udyog Ratna,” “Hall of Fame,” “Jidd Ki Kahani,” and “Outstanding Achievement – 49 Under 40 in North Maharashtra.” I have also received the prestigious “Goda Samman” award presented by 9 News Channel, Nashik. These recognitions have only increased my sense of responsibility and inspired me to continue striving for excellence.
Today, Cymbrellas is not just a cake brand—it has become a symbol of determination, hard work, quality, and employment generation. A journey that began in a small village is now bringing joy and happiness to hundreds of families.
I strongly believe that:
“Success is not about becoming great yourself; it is about helping others become great through your success.”
What started from the soil of Gondegaon has now earned the trust of thousands of customers across Maharashtra. Moving forward, my goal is to continue delivering Premium Quality Cakes at Affordable Prices to every customer, create more employment opportunities, and proudly contribute to the growth of Marathi entrepreneurship.
My Journey in One Line
“From a Civil Engineer to a successful entrepreneur—building a brand of my own while creating sweetness and employment opportunities in the lives of hundreds of families; that is the journey of Ketan Pawar and Cymbrellas.” 🎂🏆✨
— Ketan Pawar
Founder & Managing Director, Cymbrellas Cake Brand`,        // English story body — leave empty for now
  },
};

// ── Portrait placeholder shown when owner.jpg is not yet in assets ────────────
function PortraitPlaceholder() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#e8f6fd] to-[#d0edf9]">
      {/* Silhouette */}
      <svg
        viewBox="0 0 100 100"
        className="w-20 h-20 text-[#0FB4F5]/40"
        fill="currentColor"
      >
        <circle cx="50" cy="35" r="20" />
        <ellipse cx="50" cy="85" rx="30" ry="20" />
      </svg>
      <p className="text-xs text-[#0FB4F5]/60 font-medium tracking-wide text-center px-4">
        Add <span className="font-bold">owner.jpg</span>
        <br />to <span className="font-mono">src/assets/</span>
      </p>
    </div>
  );
}

// ── Language toggle pill ──────────────────────────────────────────────────────
function LangToggle({ lang, setLang }) {
  return (
    <div className="inline-flex items-center rounded-full border-2 border-[#1D2740] shadow-[3px_3px_0px_#1D2740] overflow-hidden bg-white">
      {["mar", "eng"].map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`
            px-5 py-2 text-xs font-bold tracking-widest uppercase transition-all duration-200
            ${lang === l
              ? "bg-[#0FB4F5] text-white"
              : "bg-white text-[#334155] hover:bg-gray-50"
            }
          `}
        >
          {l === "mar" ? "MAR" : "ENG"}
        </button>
      ))}
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function AboutUsPage() {
  const navigate = useNavigate();
  const [lang, setLang] = useState("mar"); // Marathi is default
  const [visible, setVisible] = useState(true);

  // Fade transition on language change
  const handleLangChange = (newLang) => {
    if (newLang === lang) return;
    setVisible(false);
    setTimeout(() => {
      setLang(newLang);
      setVisible(true);
    }, 220);
  };

  // Image entrance animation on mount
  const [imgReady, setImgReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setImgReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  const c = CONTENT[lang];
  const hasContent = c.title || c.body;

  return (
    <div className="min-h-screen bg-[#f8fbff]">

      {/* ── Top nav strip (back + lang toggle) ─────────────────────────────── */}
      <div className="fixed top-[88px] left-0 right-0 z-40 flex items-center justify-between px-6 py-3 bg-white/80 backdrop-blur-sm border-b border-gray-100">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-500 hover:text-[#0A1B4D] text-sm transition-colors font-medium"
        >
          <FaArrowLeft size={11} /> Back
        </button>

        <LangToggle lang={lang} setLang={handleLangChange} />
      </div>

      {/* ── Two-tone hero — white top / blue bottom ─────────────────────────── */}
      {/* The founder portrait overlaps the midpoint of these two halves        */}
      <div className="pt-[88px]">

        {/* White upper half */}
        <div className="relative bg-white">

          {/* Eyebrow label */}
          <div className="flex justify-center pt-14 pb-2">
            <span className="inline-block bg-[#0FB4F5]/10 text-[#0FB4F5] px-5 py-2 rounded-full text-xs tracking-[0.3em] font-semibold">
              CYMBRELLA'S THE BAKE TOWN
            </span>
          </div>

          {/* Page title */}
          <h1 className="text-center text-4xl md:text-5xl font-bold text-[#0A1B4D] mt-3 px-6">
            About Us
          </h1>

          {/* Decorative divider — same pattern used site-wide */}
          <div className="flex justify-center items-center gap-4 mt-6">
            <div className="w-14 h-1 bg-[#0A1B4D]" />
            <div className="w-5 h-5 rounded-full bg-orange-500 border-2 border-[#0A1B4D]" />
            <div className="w-3 h-3 rounded-full bg-[#0FB4F5] border border-[#0A1B4D]" />
            <div className="w-14 h-1 bg-[#0A1B4D]" />
          </div>

          {/* Space so the portrait overlaps perfectly at the boundary */}
          {/* The portrait is 240px tall; half = 120px. We push 120px down from   */}
          {/* this section's bottom so it bleeds into the blue section below.      */}
          <div className="h-32 md:h-36" />
        </div>

        {/* Blue lower section */}
        <div className="relative bg-[#0FB4F5]">

          {/* Portrait — positioned to straddle the color boundary */}
          {/* Negative top margin pulls it up over the white/blue seam            */}
          <div className="flex justify-center">
            <div
              className={`
                -mt-32 md:-mt-36
                relative z-10
                w-52 h-52 md:w-64 md:h-64
                rounded-full
                overflow-hidden
                border-[6px] border-white
                shadow-2xl
                transition-all duration-700
                ${imgReady ? "opacity-100 scale-100" : "opacity-0 scale-95"}
              `}
            >
              {ownerImg ? (
                <img
                  src={ownerImg}
                  alt="Founder"
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <PortraitPlaceholder />
              )}
            </div>
          </div>

          {/* Founder name placeholder */}
          <div className="text-center mt-6 px-6">
            {c.founderName ? (
              <h2
                className="text-2xl md:text-3xl font-bold text-black transition-opacity duration-300"
                style={{ opacity: visible ? 1 : 0 }}
              >
                {c.founderName}
              </h2>
            ) : (
              <div className="w-48 h-7 bg-white/20 rounded-full mx-auto animate-pulse" />
            )}
            <p className="text-black/70 text-sm mt-2 tracking-wider font-medium">
              Founder — Cymbrella's The Bake Town
            </p>
          </div>

          {/* ── Story content ────────────────────────────────────────────────── */}
          <div className="max-w-[calc(48rem+10px)] mx-auto px-6 py-16">

            {/* Content wrapper with fade transition */}
            <div
              className="transition-opacity duration-300"
              style={{ opacity: visible ? 1 : 0 }}
            >
              {hasContent ? (
                <div className="bg-white rounded-[28px] p-8 md:p-12 border border-[#1D2740] shadow-[6px_6px_0px_#1D2740]">

                  {/* Story title */}
                  {c.title && (
                    <h3
                      className="text-2xl md:text-3xl font-bold text-black leading-snug mb-6"
                      lang={lang === "mar" ? "mr" : "en"}
                    >
                      {c.title}
                    </h3>
                  )}

                  {/* Story body */}
                  {c.body && (
                    <div
                      className="text-black leading-relaxed text-base md:text-lg space-y-4 whitespace-pre-wrap"
                      lang={lang === "mar" ? "mr" : "en"}
                    >
                      {c.body.split("\n\n").map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                /* Content placeholder — shown when text is not yet filled in */
                <div className="text-center py-8 space-y-4">
                  <div className="space-y-3">
                    <div className="h-7 bg-white/20 rounded-xl mx-auto w-3/4 animate-pulse" />
                    <div className="h-4 bg-white/15 rounded-lg mx-auto w-full animate-pulse" />
                    <div className="h-4 bg-white/15 rounded-lg mx-auto w-5/6 animate-pulse" />
                    <div className="h-4 bg-white/15 rounded-lg mx-auto w-full animate-pulse" />
                    <div className="h-4 bg-white/15 rounded-lg mx-auto w-4/5 animate-pulse" />
                    <div className="h-4 bg-white/15 rounded-lg mx-auto w-full animate-pulse" />
                  </div>
                  <p className="text-white/40 text-xs tracking-widest uppercase mt-8 pt-4 border-t border-white/10">
                    {lang === "mar"
                      ? "सामग्री लवकरच येत आहे"
                      : "Content coming soon"}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
