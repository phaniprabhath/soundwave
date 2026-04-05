import { createClient } from '@/lib/supabase/server';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const searchParams = request.nextUrl.searchParams;
    const mood = searchParams.get('mood');
    const language = searchParams.get('language');
    const limit = parseInt(searchParams.get('limit') || '50', 10);
    const offset = parseInt(searchParams.get('offset') || '0', 10);

    // First, if filtering by language, get the language ID
    let languageId: string | null = null;
    if (language) {
      const { data: langData } = await supabase
        .from('languages')
        .select('id')
        .eq('code', language)
        .single();
      languageId = langData?.id || null;
    }

    let query = supabase
      .from('songs')
      .select(`
        id,
        title,
        duration,
        mood,
        cover_url,
        artist:artists(id, name),
        genre:genres(id, name),
        language:languages(id, code, name)
      `)
      .range(offset, offset + limit - 1);

    if (mood) {
      query = query.eq('mood', mood);
    }

    if (languageId) {
      query = query.eq('language_id', languageId);
    }

    const { data, error } = await query;

    if (error) {
      console.error('[v0] Songs fetch error:', error);
      return NextResponse.json([]);
    }

    return NextResponse.json(data || []);
  } catch (error) {
    console.error('[v0] Songs fetch exception:', error);
    return NextResponse.json([]);
  }
}
