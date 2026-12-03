import type { ReactNode } from "react";

type LinkCardProps = {
  title: string;
  url: string;
  icon?: ReactNode;
  count: number;
  onClick?: () => void;
};

export default function LinkCard({
  title,
  url,
  icon,
  count,
  onClick,
}: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="relative flex w-full items-center justify-center gap-3 rounded-3xl border border-white/70 bg-white/50 px-6 py-[18px] font-medium text-stone-700 shadow-[0_8px_30px_rgba(30,100,160,0.08)] backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:bg-white/70 hover:shadow-[0_12px_32px_rgba(30,100,160,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 dark:border-white/10 dark:bg-white/5 dark:text-stone-200 dark:shadow-none dark:hover:bg-white/10"
    >
      {icon}
      <span>{title}</span>
      <span className="absolute right-5 text-xs font-normal tabular-nums text-stone-400 dark:text-stone-500">
        {count}회
      </span>
    </a>
  );
}
