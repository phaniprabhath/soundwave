import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from('languages')
      .select('id, name, code')
      .order('name');

    if (error) {
      console.error('[v0] Languages fetch error:', error);
      return NextResponse.json([]);
    }

    return NextResponse.json(data || []);
  } catch (error) {
    console.error('[v0] Languages fetch exception:', error);
    return NextResponse.json([]);
  }
}
