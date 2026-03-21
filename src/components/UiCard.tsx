import type { ReactNode } from "react";

const UiCard = ({ children }: { children: ReactNode }) => {
    return (
        <div className="
      bg-slate-800/60 backdrop-blur-xl
      border border-slate-700/50
      rounded-2xl p-6 shadow-xl
      hover:shadow-green-500/20 hover:border-green-400
      transition-all duration-300
      hover:-translate-y-1 hover:scale-[1.02]
    ">
            {children}
        </div>
    );
};

export default UiCard;
