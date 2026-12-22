import { motion } from "framer-motion";
import { InstagramIcon, WhatsAppIcon } from "./Icons";
import { instagramLink, whatsappLink } from "../siteConfig";

/** Always-visible quick links so visitors can text / follow in one tap (mobile-first). */
export function FloatingSocials() {
  return (
    <motion.div
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-3 sm:bottom-6 sm:right-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.6 }}
    >
      <a
        href={instagramLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className="flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg shadow-black/40 transition-transform duration-200 hover:scale-110 sm:h-14 sm:w-14"
        style={{
          background:
            "linear-gradient(45deg, #F9A03F 0%, #DD2A7B 45%, #8134AF 75%, #515BD4 100%)",
        }}
      >
        <InstagramIcon size={24} />
      </a>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message me on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/40 transition-transform duration-200 hover:scale-110 sm:h-14 sm:w-14"
      >
        <WhatsAppIcon size={26} />
      </a>
    </motion.div>
  );
}
