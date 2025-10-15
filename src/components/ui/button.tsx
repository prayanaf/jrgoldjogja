import type { ButtonHTMLAttributes, ReactNode } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
}

export function Button({ children, className, ...props }: Props) {
  return (
    <button
      {...props}
      className={` ${className} rounded-lg md:rounded-xl text-sm px-3 py-1 transition md:text-base md:px-4 md:py-2 bg-accent hover:bg-yellow-300 text-primary font-semibold`}
    >
      {children}
    </button>
  );
}
