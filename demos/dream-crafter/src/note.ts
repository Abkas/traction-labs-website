import { toast } from "sonner"

const last: Record<string, string | number> = {}
/** One small message of each kind at a time. Each gets a new id: one that reuses the id of a message just fading out would fade out with it, unseen. */
export function tell(text: string, kind: "demo" | "sample" = "demo") {
  if (last[kind] !== undefined) toast.dismiss(last[kind])
  last[kind] = toast(text)
}
