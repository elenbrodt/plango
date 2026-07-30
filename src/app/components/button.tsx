import { ButtonHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

export default function Button({
  children,
  className,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <div className="flex justify-between gap-x-3">
      <button
        className={twMerge(
          "px-4 py-2 flex items-center gap-x-2 bg-primary cursor-pointer text-white rounded-lg hover:bg-primary/90 transition-colors duration-300",
          className,
        )}
        {...rest}
      >
        {children}
      </button>
    </div>
  );
}
