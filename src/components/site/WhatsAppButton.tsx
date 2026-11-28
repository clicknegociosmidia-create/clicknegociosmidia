import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import type { ReactNode } from "react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { whatsappLink } from "@/lib/site";

type Props = {
  message: string;
  children: ReactNode;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
  icon?: boolean;
};

export function WhatsAppButton({ message, children, variant = "hero", size = "lg", className, icon = true }: Props) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
        {icon && <WhatsAppIcon />}
        {children}
      </a>
    </Button>
  );
}
