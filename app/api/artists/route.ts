import { createClient } from '@/lib/supabase/server';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const searchParams = request.nextUrl.searchParams;
    const language = searchParams.get('language');
    const limit = parseInt(searchParams.get('limit') || '50', 10);

    let query = supabase
      .from('artists')
      .select(`
        id,
        name,
        bio,
        image_url,
        language:languages(id, code, name)
      `)
      .limit(limit);

    // Filter by language if provided
    if (language) {
      const { data: langData } = await supabase
        .from('languages')
        .select('id')
        .eq('code', language)
        .single();
      
      if (langData?.id) {
        query = query.eq('language_id', langData.id);
      }
    }

    const { data, error } = await query;

    if (error) {
      console.error('[v0] Artists fetch error:', error);
      return NextResponse.json([]);
    }

    return NextResponse.json(data || []);
  } catch (error) {
    console.error('[v0] Artists fetch exception:', error);
    return NextResponse.json([]);
  }
}
