import clsx from "clsx";
import { type ElementType, type HTMLAttributes, type ReactNode, createElement } from "react";

type ContainerSize = "sm" | "md" | "lg" | "xl" | "full";

interface ContainerProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  size?: ContainerSize;
  children: ReactNode;
}

const sizeStyles: Record<ContainerSize, string> = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-7xl",
  xl: "max-w-[90rem]",
  full: "max-w-full",
};

export function Container({
  as = "div",
  size = "lg",
  className,
  children,
  ...props
}: ContainerProps) {
  return createElement(
    as,
    {
      className: clsx(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        sizeStyles[size],
        className,
      ),
      ...props,
    },
    children,
  );
}
