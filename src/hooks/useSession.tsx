import { useEffect, useState } from "react";
import { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

export function useSession() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function getSession() {
      const {
        data: { session: initialSession },
        error,
      } = await supabase.auth.getSession();

      if (mounted) {
        if (initialSession) setSession(initialSession);
        setLoading(false);
      }

      if (error) {
        console.error(error);
      }
    }

    getSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      if (mounted) {
        setSession(currentSession);
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  return {
    session,
    user: session?.user ?? null,
    data: session?.user.user_metadata ?? null,
    isLoading: loading,
    isAuthenticated: !!session?.user,
  };
}
