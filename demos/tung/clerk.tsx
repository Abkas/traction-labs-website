// Stands in for the login widgets in the header.
import { toast } from "sonner"

export const OrganizationSwitcher = (_: Record<string, unknown>) => (
  <button type="button" onClick={() => toast.info("This is a demo, so there is one sample workspace.", { id: "demo" })}
    className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground">Sample workspace</button>
)
export const UserButton = () => (
  <button type="button" aria-label="Your account" onClick={() => toast.info("This is a demo, so there is no login.", { id: "demo" })}
    className="grid size-8 place-items-center rounded-full bg-blush text-sm font-semibold text-blush-foreground">Y</button>
)
