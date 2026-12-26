import { Toaster } from "sonner";

export default function Notifications({ id }: { id?: string }) {
  return (
    <Toaster
      id={id}
      duration={2600}
      position="bottom-center"
      visibleToasts={1}
      toastOptions={{
        style: {
          background: "var(--surface)",
          color: "var(--ink)",
          borderColor: "var(--border)",
          fontFamily: "var(--display)",
        },
      }}
    />
  );
}
