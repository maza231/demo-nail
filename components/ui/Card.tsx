import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

export default function Card({ children, className = "" }: Props) {
  return (
    <div
      className={`rounded-xl2 border border-white/60 bg-white p-6 shadow-card transition-transform duration-200 hover:-translate-y-1 ${className}`}
    >
      {children}
    </div>
  );
}
