// The demo's own settings page: only what works here.
import { useTheme } from "next-themes"
import { Eye, EyeOff } from "lucide-react"
import { Choice, PageHeader } from "@/components/bits"
import { BuddyEditor } from "@/components/Buddy"
import { Button } from "@/components/ui/button"
import { useBuddyLook } from "@/lib/look"
import type { Me } from "#types"

export default function SettingsPage({ me }: { me: Me }) {
  const { theme, setTheme } = useTheme(), [look, setLook] = useBuddyLook()
  return (
    <div className="mx-auto grid max-w-2xl gap-8 pb-10">
      <PageHeader title="Settings" description={`You are looking around as ${me.email}`} />
      <section className="grid gap-4">
        <div className="grid gap-1"><h2 className="font-medium">Light or dark</h2><p className="text-sm text-muted-foreground">Changes the whole app at once.</p></div>
        <Choice label="Light or dark" value={theme ?? "dark"} onChange={setTheme} options={[["light", "Light"], ["dark", "Dark"], ["system", "Automatic"]]} />
      </section>
      <section className="grid gap-4 border-t pt-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="grid gap-1"><h2 className="font-medium">Scene Buddy</h2><p className="text-sm text-muted-foreground">The little one in the corner. Give it a colour, a shape and a face.</p></div>
          <Button variant="outline" size="sm" onClick={() => setLook({ hidden: !look.hidden })}>{look.hidden ? <><Eye /> Show it</> : <><EyeOff /> Hide it</>}</Button>
        </div>
        <div className="lux-card rounded-2xl p-5"><BuddyEditor /></div>
      </section>
      <p className="border-t pt-8 text-sm text-muted-foreground">This is a demo: nothing is saved, and a refresh puts everything back.</p>
    </div>
  )
}
