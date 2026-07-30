import { supabase } from "@/integrations/supabase/client";

export type PageInterface<TBody = object | undefined> = {
  page: string;
  met: "POST" | "GET" | "PUT" | "DELETE" | "PATCH";
  body?: TBody;
};

export default async function api<TData, TBody = object | undefined>({
  page,
  met,
  body,
}: PageInterface<TBody>): Promise<TData> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const token = session?.access_token;

  const apiUrl = "/api-proxy";

  const response = await fetch(`${apiUrl}/${page}`, {
    method: met,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (response.status === 401) {
    window.location.href = "/login";
    return Promise.reject("Unauthorized");
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Erro ao carregar`);
  }

  return response.json() as Promise<TData>;
}
