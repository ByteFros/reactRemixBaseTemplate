import React from "react";
import { Spinner } from "@heroui/react";

export interface LoadingProps {
  size?: "sm" | "md" | "lg";
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger" | "white";
  label?: string;
  labelColor?: "foreground" | "primary" | "secondary" | "success" | "warning" | "danger";
  className?: string;
}

export const Loading: React.FC<LoadingProps> = ({
  size = "md",
  color = "primary",
  label,
  labelColor = "foreground",
  className,
}) => {
  return (
    <Spinner
      size={size}
      color={color}
      label={label}
      labelColor={labelColor}
      className={className}
    />
  );
};
