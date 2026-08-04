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
        "flex gap-2 bg-slate-200 py-2 px-3 rounded-lg w-full justify-center",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
};
