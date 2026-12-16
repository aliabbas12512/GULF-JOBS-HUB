import "server-only";
import { supabaseAdmin } from "@/lib/supabase/server";
import type { Category, Country, Location, Company } from "@/types";
import { safePublicRead, type ReadOptions } from "./resilient";

export async function getCountries(options: ReadOptions = {}): Promise<Country[]> {
  return safePublicRead("getCountries", async () => {
  const { data, error } = await supabaseAdmin
    .from("countries")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw new Error(error.message);
    return data ?? [];
  }, [], options);
}

export async function getLocations(options: ReadOptions = {}): Promise<Location[]> {
  return safePublicRead("getLocations", async () => {
  const { data, error } = await supabaseAdmin
    .from("locations")
    .select("*")
    .order("name", { ascending: true });
  if (error) throw new Error(error.message);
    return data ?? [];
  }, [], options);
}

export async function getLocationsByCountry(countryId: string, options: ReadOptions = {}): Promise<Location[]> {
  return safePublicRead("getLocationsByCountry", async () => {
  const { data, error } = await supabaseAdmin
    .from("locations")
    .select("*")
    .eq("country_id", countryId)
    .order("name", { ascending: true });
  if (error) throw new Error(error.message);
    return data ?? [];
  }, [], options);
}

export async function getCategories(options: ReadOptions = {}): Promise<Category[]> {
  return safePublicRead("getCategories", async () => {
  const { data, error } = await supabaseAdmin
    .from("categories")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw new Error(error.message);
    return data ?? [];
  }, [], options);
}

export async function getCompanies(options: ReadOptions = {}): Promise<Company[]> {
  return safePublicRead("getCompanies", async () => {
  const { data, error } = await supabaseAdmin
    .from("companies")
    .select("*")
    .order("name", { ascending: true });
  if (error) throw new Error(error.message);
    return data ?? [];
  }, [], options);
}

export async function getCategoryJobCounts(options: ReadOptions = {}): Promise<Record<string, number>> {
  return safePublicRead("getCategoryJobCounts", async () => {
  const { data, error } = await supabaseAdmin
    .from("jobs")
    .select("category_id")
    .eq("status", "published");
  if (error) throw new Error(error.message);
  const counts: Record<string, number> = {};
  for (const row of data ?? []) {
    if (!row.category_id) continue;
    counts[row.category_id] = (counts[row.category_id] ?? 0) + 1;
  }
    return counts;
  }, {}, options);
}

export async function getLocationJobCounts(options: ReadOptions = {}): Promise<Record<string, number>> {
  return safePublicRead("getLocationJobCounts", async () => {
  const { data, error } = await supabaseAdmin
    .from("jobs")
    .select("location_id")
    .eq("status", "published");
  if (error) throw new Error(error.message);
  const counts: Record<string, number> = {};
  for (const row of data ?? []) {
    if (!row.location_id) continue;
    counts[row.location_id] = (counts[row.location_id] ?? 0) + 1;
  }
    return counts;
  }, {}, options);
}

export async function createCategory(name: string, slug: string) {
  const { data, error } = await supabaseAdmin
    .from("categories")
    .insert({ name, slug })
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
}

export async function deleteCategory(id: string) {
  const { error } = await supabaseAdmin.from("categories").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

export async function createLocation(countryId: string, name: string, slug: string) {
  const { data, error } = await supabaseAdmin
    .from("locations")
    .insert({ country_id: countryId, name, slug })
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
}

export async function deleteLocation(id: string) {
  const { error } = await supabaseAdmin.from("locations").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

export async function createCompany(name: string, slug: string, logoUrl?: string | null) {
  const { data, error } = await supabaseAdmin
    .from("companies")
    .insert({ name, slug, logo_url: logoUrl ?? null })
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
}

export async function deleteCompany(id: string) {
  const { error } = await supabaseAdmin.from("companies").delete().eq("id", id);
  if (error) throw new Error(error.message);
}
