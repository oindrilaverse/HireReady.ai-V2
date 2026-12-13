"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { createClient } from "@/utils/supabase/client";
import { useCareerStore } from "@/store/careerStore";

interface AuthContextValue {
  user: any | null;
  session: any | null;
  loading: boolean;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  session: null,
  loading: false,
  refreshSession: async () => {},
});

/**
 * Caches user session state across all 5 App Router pages so navigating
 * never re-fetches auth on every route click.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const { user, setUser } = useCareerStore();
  const [session, setSession] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  const hydrateFromClient = async () => {
    const supabase = createClient();
    try {
      const offline = supabase.auth.getSessionOffline?.();
      if (offline?.user) {
        setSession(offline);
        setUser(offline.user);
        setLoading(false);
        return;
      }

      const { data } = await supabase.auth.getSession();
      const activeSession = data?.session ?? null;
      setSession(activeSession);
      setUser(activeSession?.user ?? null);
    } catch {
      // fail gracefully
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    hydrateFromClient();
    const supabase = createClient();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event: string, nextSession: any) => {
      setSession(nextSession ?? null);
      setUser(nextSession?.user ?? null);
      setLoading(false);
    });

    return () => {
      subscription?.unsubscribe?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user: user ?? session?.user ?? null,
        session,
        loading,
        refreshSession: hydrateFromClient,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthSession() {
  return useContext(AuthContext);
}
