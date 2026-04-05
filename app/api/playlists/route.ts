import { createClient } from '@/lib/supabase/server';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // If no user, return empty array instead of error (allows page to render)
    if (!user) {
      return NextResponse.json([]);
    }

    const { data, error } = await supabase
      .from('playlists')
      .select(`
        id,
        name,
        description,
        cover_url,
        is_public,
        created_at,
        playlist_songs(
          id,
          song:songs(
            id,
            title,
            duration,
            cover_url,
            artist:artists(name),
            genre:genres(name)
          )
        )
      `)
      .eq('user_id', user.id);

    if (error) {
      console.error('[v0] Playlists fetch error:', error);
      return NextResponse.json([]);
    }

    return NextResponse.json(data || []);
  } catch (error) {
    console.error('[v0] Playlists fetch exception:', error);
    return NextResponse.json([]);
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: 'Please log in to create playlists' },
        { status: 401 }
      );
    }

    const { name, description, cover_url, is_public } = await request.json();

    const { data, error } = await supabase
      .from('playlists')
      .insert({
        name,
        description,
        cover_url,
        is_public: is_public ?? true,
        user_id: user.id,
      })
      .select();

    if (error) {
      console.error('[v0] Playlist create error:', error);
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(data?.[0] || null);
  } catch (error) {
    console.error('[v0] Playlist create exception:', error);
    return NextResponse.json(
      { error: 'Failed to create playlist' },
      { status: 500 }
    );
  }
}
