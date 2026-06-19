import { supabase } from "@/integrations/supabase/client";

/** Convert a storage path to a public-friendly URL for the private community-photos bucket. */
export async function signedPhotoUrl(path: string, expirySec = 60 * 60 * 24 * 7): Promise<string> {
  const { data } = await supabase.storage.from("community-photos").createSignedUrl(path, expirySec);
  return data?.signedUrl ?? "";
}

export async function signedPhotoUrlsMap(paths: string[]): Promise<Record<string, string>> {
  if (!paths.length) return {};
  const { data } = await supabase.storage.from("community-photos").createSignedUrls(paths, 60 * 60 * 24 * 7);
  const out: Record<string, string> = {};
  data?.forEach((d) => { if (d.path && d.signedUrl) out[d.path] = d.signedUrl; });
  return out;
}