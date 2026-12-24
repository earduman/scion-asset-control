import { WaitlistForm } from "@/components/site/WaitlistForm";

function LoyaltyModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="loyalty-modal-title"
    >
      <div className="relative w-full max-w-lg rounded-lg border border-hairline bg-background p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close loyalty signup"
          className="absolute top-4 right-4 rounded-md p-1.5 text-muted-foreground transition hover:bg-surface hover:text-foreground"
        >
          <X className="size-4" />
        </button>

        <p className="label-mono inline-flex items-center gap-1.5 text-primary">
          <Sparkles className="size-3.5" aria-hidden="true" />
          Scion Loyalty Program
        </p>
        <h2
          id="loyalty-modal-title"
          className="mt-3 text-2xl font-medium tracking-[-0.025em]"
        >
          Join the Loyalty Program
        </h2>
        <p className="mt-2 mb-6 text-sm leading-relaxed text-muted-foreground">
          Register for early member perks, subscription updates, and beta community rewards.
        </p>

        <WaitlistForm variant="loyalty" />
      </div>
    </div>
  );
}
