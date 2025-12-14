import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  isLoading = false,
  className = "",
  disabled,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-white";

  const variants = {
    primary:
      "bg-zinc-900 text-zinc-50 hover:bg-zinc-900/90 focus:ring-zinc-900 h-10 px-4 py-2 rounded-md text-sm",
    secondary:
      "bg-zinc-100 text-zinc-900 hover:bg-zinc-100/80 focus:ring-zinc-500 h-10 px-4 py-2 rounded-md text-sm",
    danger:
      "bg-red-50 text-red-900 hover:bg-red-100/80 focus:ring-red-500 h-10 px-4 py-2 rounded-md text-sm",
    ghost:
      "hover:bg-zinc-100 hover:text-zinc-900 h-10 px-4 py-2 rounded-md text-sm",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : null}
      {children}
    </button>
  );
};
