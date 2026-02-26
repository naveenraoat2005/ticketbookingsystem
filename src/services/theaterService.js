import { supabase } from './supabaseClient';

// ─── Get All Theaters ────────────────────────────────────────────────────────
export async function getAllTheaters() {
  try {
    const { data, error } = await supabase
      .from('theaters')
      .select('*')
      .order('name', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching theaters:', error);
    return [];
  }
}

// ─── Get Theater by ID ───────────────────────────────────────────────────────
export async function getTheaterById(id) {
  try {
    const { data, error } = await supabase
      .from('theaters')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching theater:', error);
    return null;
  }
}

// ─── Get Theaters for Movie ──────────────────────────────────────────────────
export async function getTheatersForMovie(movieId) {
  try {
    const { data, error } = await supabase
      .from('movie_theater_mapping')
      .select('theater_id, theaters(*)')
      .eq('movie_id', movieId);

    if (error) throw error;
    
    return data.map(item => item.theaters) || [];
  } catch (error) {
    console.error('Error fetching theaters for movie:', error);
    return [];
  }
}

// ─── Add Theater ─────────────────────────────────────────────────────────────
export async function addTheater(theaterData) {
  try {
    const { data, error } = await supabase
      .from('theaters')
      .insert([
        {
          ...theaterData,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ])
      .select();

    if (error) throw error;
    return data[0];
  } catch (error) {
    throw new Error(error.message || 'Failed to add theater');
  }
}

// ─── Update Theater ──────────────────────────────────────────────────────────
export async function updateTheater(id, updates) {
  try {
    const { data, error } = await supabase
      .from('theaters')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select();

    if (error) throw error;
    return data[0];
  } catch (error) {
    throw new Error(error.message || 'Failed to update theater');
  }
}

// ─── Delete Theater ──────────────────────────────────────────────────────────
export async function deleteTheater(id) {
  try {
    const { error } = await supabase
      .from('theaters')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  } catch (error) {
    throw new Error(error.message || 'Failed to delete theater');
  }
}

// ─── Map Movie to Theater ────────────────────────────────────────────────────
export async function mapMovieToTheater(movieId, theaterId, shows) {
  try {
    const { data, error } = await supabase
      .from('movie_theater_mapping')
      .insert([
        {
          movie_id: movieId,
          theater_id: theaterId,
          shows: shows,
          created_at: new Date().toISOString(),
        },
      ])
      .select();

    if (error) throw error;
    return data[0];
  } catch (error) {
    throw new Error(error.message || 'Failed to map movie to theater');
  }
}

// ─── Remove Movie from Theater ───────────────────────────────────────────────
export async function removeMovieFromTheater(movieId, theaterId) {
  try {
    const { error } = await supabase
      .from('movie_theater_mapping')
      .delete()
      .eq('movie_id', movieId)
      .eq('theater_id', theaterId);

    if (error) throw error;
    return true;
  } catch (error) {
    throw new Error(error.message || 'Failed to remove movie from theater');
  }
}
