import React from "react";
import { Select as HeroSelect, SelectItem } from "@heroui/react";

export interface SelectOption {
  key: string;
  label: string;
  value: string;
}

export interface SelectProps {
  label?: string;
  placeholder?: string;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
  isInvalid?: boolean;
  errorMessage?: string;
  description?: string;
  size?: "sm" | "md" | "lg";
  variant?: "flat" | "bordered" | "faded" | "underlined";
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  fullWidth?: boolean;
  className?: string;
  name?: string;
}

export const Select: React.FC<SelectProps> = ({
  label,
  placeholder,
  options,
  value,
  defaultValue,
  onChange,
  disabled = false,
  required = false,
  isInvalid = false,
  errorMessage,
  description,
  size = "md",
  variant = "bordered",
  color = "default",
  fullWidth = true,
  className,
  name,
}) => {
  return (
    <HeroSelect
      label={label}
      placeholder={placeholder}
      selectedKeys={value ? [value] : undefined}
      defaultSelectedKeys={defaultValue ? [defaultValue] : undefined}
      onSelectionChange={(keys) => {
        const selectedKey = Array.from(keys)[0] as string;
        onChange?.(selectedKey);
      }}
      disabled={disabled}
      isRequired={required}
      isInvalid={isInvalid}
      errorMessage={errorMessage}
      description={description}
      size={size}
      variant={variant}
      color={color}
      fullWidth={fullWidth}
      className={className}
      name={name}
    >
      {options.map((option) => (
        <SelectItem key={option.key} value={option.value}>
          {option.label}
        </SelectItem>
      ))}
    </HeroSelect>
  );
};
