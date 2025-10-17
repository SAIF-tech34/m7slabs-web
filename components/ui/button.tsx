"use client";

import Link, { LinkProps } from "next/link";
import {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
  forwardRef,
} from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

const baseStyles =
  "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#4DB4FE] text-[#0D2E41] hover:bg-[#1C95DE] hover:text-white focus-visible:outline-[#1C95DE]",
  secondary:
    "border border-[#1C95DE] text-[#1C95DE] hover:bg-[#1C95DE] hover:text-white focus-visible:outline-[#1C95DE]",
  ghost:
    "text-[#1C95DE] hover:text-[#0D2E41] focus-visible:outline-[#1C95DE]",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], className)}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

type AnchorProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

type ButtonLinkProps = LinkProps &
  AnchorProps & {
    children: ReactNode;
    className?: string;
    variant?: ButtonVariant;
  };

export function ButtonLink({
  className,
  variant = "primary",
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link {...props} className={cn(baseStyles, variantStyles[variant], className)}>
      {children}
    </Link>
  );
}
