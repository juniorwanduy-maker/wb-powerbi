import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = (props: ToasterProps) => (
  <Sonner
    position="bottom-right"
    toastOptions={{
      unstyled: true,
      classNames: {
        toast:
          "flex w-full items-start gap-3 rounded-lg border border-line bg-surface p-5 font-sans text-sm text-fg shadow-2xl",
        title: "font-display text-base font-semibold",
        description: "mt-1 text-muted",
        error: "border-destructive/50", success: "border-brand/40",
      },
    }}
    {...props}
  />
);

export { Toaster };
