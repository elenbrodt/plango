import { HTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

export const Card = ({
  children,
  className,
  ...rest
}: HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={twMerge(
        "flex gap-4 bg-slate-200 py-4 px-8 rounded-lg w-full",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
};
