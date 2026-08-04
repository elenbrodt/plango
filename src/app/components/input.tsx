import { twMerge } from "tailwind-merge";
export type InputType = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  info?: string;
  className?: string;
  percentage?: boolean;
  error?: boolean;
};
export const Input = ({ label, className, percentage, ...rest }: InputType) => {
  return (
    <div className={"flex flex-col gap-y-2 w-full "}>
      <div className="flex justify-between items-center text-sm text-black">
        <label className="text-xs 2xl:text-sm">{label}</label>
      </div>
      <div
        className={twMerge(
          ` border border-black text-black text-sm rounded-lg flex items-center justify-center w-full p-2.5 h-7 2xl:h-8 `,
          className,
        )}
      >
        <input
          type="text"
          className="bg-transparent text-xs 2xl:text-sm ring-0 focus:outline-hidden w-full"
          placeholder="R$ 0,00"
          {...rest}
        />
        {percentage && <span className="text-xs text-text ml-2">%</span>}
      </div>
    </div>
  );
};
