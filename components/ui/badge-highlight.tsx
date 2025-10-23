import React from "react";

interface BadgeHighlightProps {
  showDot?: boolean;
  children?: React.ReactNode;
}

const BadgeHighlight: React.FC<BadgeHighlightProps> = ({
  showDot = false,
  children,
}) => {
  return (
    <div className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-white/20 to-white/5 p-px mb-7">
      <div className="flex items-center gap-2 rounded-full bg-black px-4 py-2">
        {showDot && <span className="w-2 h-2 bg-white rounded-full"></span>}
        <span className="bg-gradient-to-r from-gray-400 via-gray-100 to-gray-400 bg-clip-text text-transparent font-medium text-sm">
          {children}
        </span>
      </div>
    </div>
  );
};

export default BadgeHighlight;
