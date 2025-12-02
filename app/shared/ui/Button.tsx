import React from "react";
import { Button as HeroButton } from "@heroui/react";

export interface ButtonProps {
  variant?: "solid" | "bordered" | "light" | "flat" | "faded" | "shadow" | "ghost";
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  isLoading?: boolean;
  fullWidth?: boolean;
  startContent?: React.ReactNode;
  endContent?: React.ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
}

export const Button: React.FC<ButtonProps> = ({
  variant = "solid",
  color = "primary",
  size = "md",
  children,
  onClick,
  disabled = false,
  isLoading = false,
  fullWidth = false,
  startContent,
  endContent,
  className,
  type = "button",
}) => {
  return (
    <HeroButton
      variant={variant}
      color={color}
      size={size}
      onClick={onClick}
      disabled={disabled}
      isLoading={isLoading}
      fullWidth={fullWidth}
      startContent={startContent}
      endContent={endContent}
      className={className}
      type={type}
    >
      {children}
    </HeroButton>
  );
};
