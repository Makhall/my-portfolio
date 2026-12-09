import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  download?: boolean | string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  "aria-label"?: string;
};

export function Button({
  children,
  href,
  variant = "primary",
  className,
  download,
  type = "button",
  onClick,
  disabled,
  ...rest
}: ButtonProps) {
  const classes = cn(
    "btn",
    variant === "primary" ? "btn-primary" : "btn-secondary",
    disabled && "pointer-events-none opacity-50",
    className,
  );

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        download={download}
        onClick={onClick}
        data-cursor="link"
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      data-cursor="link"
      {...rest}
    >
      {children}
    </button>
  );
}
