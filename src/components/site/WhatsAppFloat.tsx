import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { WA_MESSAGES, whatsappLink } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <Button asChild size="icon" className="fixed bottom-5 right-5 z-50 size-14 rounded-full bg-whatsapp text-whatsapp-foreground shadow-card transition-transform hover:scale-110 hover:bg-whatsapp [&_svg]:size-7 motion-reduce:transition-none motion-reduce:hover:scale-100">
      <a
      href={whatsappLink(WA_MESSAGES.geral)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      title="Conversar no WhatsApp"
    >
      <WhatsAppIcon />
    </a>
    </Button>
  );
}
