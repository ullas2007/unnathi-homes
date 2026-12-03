import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

// Website content the builder can edit from /admin.
// Stored in the Supabase table "site_content" (key/value rows).
// Every page falls back to its built-in content when a row is missing,
// so the website keeps working even before the table is set up.

export async function loadSiteContent() {
  const { data, error } = await supabase.from("site_content").select("key, value");
  if (error) return { content: {}, error };
  const content = {};
  (data || []).forEach((row) => {
    content[row.key] = row.value;
  });
  return { content, error: null };
}

export async function saveSiteContent(key, value) {
  const { error } = await supabase.from("site_content").upsert({ key, value });
  return error;
}

export function useSiteContent() {
  const [content, setContent] = useState(null);
  useEffect(() => {
    let alive = true;
    loadSiteContent().then(({ content }) => {
      if (alive) setContent(content || {});
    });
    return () => {
      alive = false;
    };
  }, []);
  return content;
}

// Parse a JSON list stored in a site_content row.
// Returns the fallback when the row is missing, empty or invalid.
export function parseList(raw, fallback) {
  if (!raw) return fallback;
  try {
    const list = JSON.parse(raw);
    if (!Array.isArray(list) || list.length === 0) return fallback;
    return list.filter((item) => item && typeof item === "object");
  } catch {
    return fallback;
  }
}
