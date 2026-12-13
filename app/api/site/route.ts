import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-server';

export const revalidate = 60;

// Public content managed from /admin: active products + site settings. Empty when Supabase isn't set up.
export async function GET() {
  const sb = supabaseAdmin();
  if (!sb) return NextResponse.json({ products: [], settings: {} });
  const [p, s] = await Promise.all([
    sb.from('products').select('id,category,title_en,title_es,brand,size,condition,price,image_url,active,sort')
      .eq('active', true).order('sort', { ascending: true }).order('created_at', { ascending: false }).limit(200),
    sb.from('site_settings').select('key,value'),
  ]);
  const settings: Record<string, unknown> = {};
  for (const row of s.data || []) settings[row.key as string] = row.value;
  return NextResponse.json({ products: p.data || [], settings });
}
