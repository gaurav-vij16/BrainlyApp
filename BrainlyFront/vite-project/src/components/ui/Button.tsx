import React from "react";

export interface ButtonProps {
  variant: "primary" | "secondary";
  size: "sm" | "md" | "lg";
  text: string;
  startIcon?: string;
  endIcon?: string;
  onClick: () => void;
}

export const Button: React.FC<ButtonProps> = ({
  variant,
  size,
  text,
  startIcon,
  endIcon,
  onClick,
}) => {
  const variantClass =
    variant === "primary" ? "bg-amber-600 text-white" : "bg-amber-950 text-gray-200";

  const sizeClass =
    size === "sm"
      ? "px-2 py-1 text-sm"
      : size === "md"
      ? "px-4 py-2 text-base"
      : "px-6 py-3 text-lg";

  return (
    <button
      onClick={onClick}
      className={`rounded-xl font-medium ${variantClass} ${sizeClass} flex items-center gap-2`}
    >
      {startIcon && <span className="material-icons">{startIcon}</span>}
      {text}
      {endIcon && <span className="material-icons">{endIcon}</span>}
    </button>
  );
};
