import React from "react";
import { Textarea } from "@heroui/react";

export interface TextAreaProps {
  label?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  isInvalid?: boolean;
  errorMessage?: string;
  description?: string;
  minRows?: number;
  maxRows?: number;
  size?: "sm" | "md" | "lg";
  variant?: "flat" | "bordered" | "faded" | "underlined";
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  fullWidth?: boolean;
  className?: string;
  name?: string;
  maxLength?: number;
}

export const TextArea: React.FC<TextAreaProps> = ({
  label,
  placeholder,
  value,
  defaultValue,
  onChange,
  disabled = false,
  readOnly = false,
  required = false,
  isInvalid = false,
  errorMessage,
  description,
  minRows = 3,
  maxRows,
  size = "md",
  variant = "bordered",
  color = "default",
  fullWidth = true,
  className,
  name,
  maxLength,
}) => {
  return (
    <Textarea
      label={label}
      placeholder={placeholder}
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      isInvalid={isInvalid}
      errorMessage={errorMessage}
      description={description}
      minRows={minRows}
      maxRows={maxRows}
      size={size}
      variant={variant}
      color={color}
      fullWidth={fullWidth}
      className={className}
      name={name}
      maxLength={maxLength}
    />
  );
};
