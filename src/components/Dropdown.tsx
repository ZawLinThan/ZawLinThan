import * as Select from "@radix-ui/react-select";
import Arrow from "./Arrow";

interface DropdownProps {
  id?: string;
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onValueChange: (value: string) => void;
}

export default function Dropdown({
  id,
  label,
  options,
  value,
  onValueChange,
}: DropdownProps) {
  return (
    <Select.Root value={value} onValueChange={onValueChange}>
      <Select.Trigger className="dropdown" id={id} aria-label={label}>
        <Select.Value>
          {options.find((option) => option.value === value)?.label}
        </Select.Value>
        <Select.Icon asChild>
          <Arrow />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          className="dropdown-menu"
          position="popper"
          sideOffset={6}
          collisionPadding={12}
        >
          <Select.Viewport>
            {options.map(({ value, label }) => (
              <Select.Item
                key={value}
                value={value}
                className="dropdown-option"
              >
                <Select.ItemText>{label}</Select.ItemText>
                <Select.ItemIndicator>✓</Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
