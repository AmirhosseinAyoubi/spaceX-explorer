import clsx from "clsx";
import {
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
  createElement,
} from "react";

// Heading

type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingLevel;
  children: ReactNode;
}

const headingStyles: Record<HeadingLevel, string> = {
  h1: "text-3xl sm:text-4xl font-bold tracking-tight",
  h2: "text-2xl sm:text-3xl font-bold tracking-tight",
  h3: "text-xl sm:text-2xl font-semibold",
  h4: "text-lg font-semibold",
  h5: "text-base font-semibold",
  h6: "text-sm font-semibold",
};

export function Heading({
  as = "h2",
  className,
  children,
  ...props
}: HeadingProps) {
  return createElement(
    as,
    {
      className: clsx("text-foreground", headingStyles[as], className),
      ...props,
    },
    children,
  );
}

// Text

type TextSize = "xs" | "sm" | "base" | "lg" | "xl";

interface TextProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  size?: TextSize;
  muted?: boolean;
  weight?: "normal" | "medium" | "semibold" | "bold";
  children: ReactNode;
}

const textSizeStyles: Record<TextSize, string> = {
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
};

const textWeightStyles: Record<string, string> = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
};

export function Text({
  as: Component = "p",
  size = "base",
  muted = false,
  weight = "normal",
  className,
  children,
  ...props
}: TextProps) {
  return (
    <Component
      className={clsx(
        textSizeStyles[size],
        textWeightStyles[weight],
        muted ? "text-muted" : "text-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

// Label

interface LabelProps extends HTMLAttributes<HTMLLabelElement> {
  htmlFor?: string;
  required?: boolean;
  children: ReactNode;
}

export function Label({
  htmlFor,
  required,
  className,
  children,
  ...props
}: LabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={clsx("block text-sm font-medium text-foreground", className)}
      {...props}
    >
      {children}
      {required && (
        <span className="ml-0.5 text-danger" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}
