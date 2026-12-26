import * as Tooltip from "@radix-ui/react-tooltip";
import type { ReactElement } from "react";

export default function ControlHint({
  children,
  inline = false,
}: {
  children: ReactElement<{ "aria-label"?: string }>;
  inline?: boolean;
}) {
  const label = children.props["aria-label"];
  if (!label) return children;
  const content = (
    <Tooltip.Content
      className="control-hint"
      side={inline ? "bottom" : "top"}
      sideOffset={7}
      collisionPadding={8}
    >
      {label}
    </Tooltip.Content>
  );
  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
      {inline ? content : <Tooltip.Portal>{content}</Tooltip.Portal>}
    </Tooltip.Root>
  );
}
