import Image from "next/image";
import MetaEventLink from "@/components/meta-event-link";

export default function FloatingTelegram() {
  return (
    <MetaEventLink
      href="https://t.me/costumerastrade"
      metaEvent="Contact"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on Telegram"
      className="fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-[#229ED9] shadow-lg transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#229ED9]"
    >
      <Image
        src="/telegram.svg"
        alt=""
        width={30}
        height={30}
        priority
      />
    </MetaEventLink>
  );
}
