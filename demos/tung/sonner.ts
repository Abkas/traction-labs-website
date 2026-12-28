// The app's toasts, except that "This is a demo…" comes as a calm note and not as a red error.
import { toast as real, type ExternalToast } from "sonner-original"
export { Toaster, type ToasterProps } from "sonner-original"

type Text = Parameters<typeof real.error>[0]
export const toast: typeof real = Object.assign(((m: Text, o?: ExternalToast) => real(m, o)) as typeof real, real, {
  error: (m: Text, o?: ExternalToast) => (typeof m === "string" && m.startsWith("This is a demo") ? real.info(m, { ...o, id: "demo" }) : real.error(m, o)),
})
