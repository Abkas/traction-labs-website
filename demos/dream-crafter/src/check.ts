// Only for the type check: our stand-in has everything the app's own file has, in the same shape.
import type * as theirs from "@/lib/api"
import type * as ours from "./api"
type Fits<A, B extends A> = [A, B]
export type Check = Fits<typeof theirs, typeof ours>
