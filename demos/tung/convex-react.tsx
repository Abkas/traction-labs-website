// Stands in for convex/react: the same hooks, answered from memory (store.ts). Always signed in.
import { useMemo, useSyncExternalStore, type ReactNode } from "react"
import { getFunctionName, type FunctionReference } from "convex/server"
import { runMutation, runQuery, subscribe, version } from "./store"

type Ref = FunctionReference<"query" | "mutation">
type Args = Record<string, unknown>

export function useQuery(ref: Ref, args?: Args | "skip") {
  const v = useSyncExternalStore(subscribe, version)
  const name = args === "skip" ? "" : getFunctionName(ref)
  const key = JSON.stringify(args ?? {})
  return useMemo(() => (name ? runQuery(name, JSON.parse(key) as Args) : undefined), [name, key, v]) // v: the data changed
}
export function useMutation(ref: Ref) {
  const name = getFunctionName(ref)
  return useMemo(() => (args?: Args) => runMutation(name, args ?? {}), [name])
}
export const Authenticated = ({ children }: { children: ReactNode }) => <>{children}</>
export const Unauthenticated = (_: { children: ReactNode }) => null
export const AuthLoading = (_: { children: ReactNode }) => null
