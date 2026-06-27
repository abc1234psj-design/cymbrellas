import { FaWhatsapp } from "react-icons/fa";

export default function FloatingWhatsApp() {
  const handleClick = () => {
    const phone = "";

    const message =
      "Hi Cymbrellas, I'd like to know more about your cakes.";

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(
        message
      )}`,
      "_blank"
    );
  };

  return (
    <button
      onClick={handleClick}
      className="
        fixed
        bottom-6
        right-6
        w-14
        h-14
        rounded-full
        bg-green-500
        text-white
        shadow-xl
        flex
        items-center
        justify-center
        hover:scale-110
        transition-all
        z-50
      "
    >
      <FaWhatsapp size={28} />
    </button>
  );
}