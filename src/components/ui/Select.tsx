import type { SelectHTMLAttributes } from "react";
import { ChevronDownIcon } from "./Icon";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  hideLabel?: boolean;
};

const selectClasses =
  "h-12 w-full appearance-none rounded-full border border-ink/12 bg-white pr-10 pl-5 text-[13.5px] text-ink transition-colors duration-300 hover:border-ink/25 focus:border-ink/40 focus:outline-none";

export default function Select({ label, hideLabel = false, className = "", children, ...props }: SelectProps) {
  return (
    <label className={`block min-w-0 ${className}`}>
      <span className={hideLabel ? "sr-only" : "eyebrow mb-2.5 block text-ink/40"}>{label}</span>
      <span className="relative block min-w-0">
        <select className={selectClasses} {...props}>
          {children}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-ink/40" />
      </span>
    </label>
  );
}
