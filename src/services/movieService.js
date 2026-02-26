import { supabase } from './supabaseClient';

// ─── Get All Movies ──────────────────────────────────────────────────────────
export async function getAllMovies() {
  try {
    const { data, error } = await supabase
      .from('movies')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching movies:', error);
    return [];
  }
}

// ─── Get Movie by ID ─────────────────────────────────────────────────────────
export async function getMovieById(id) {
  try {
    const { data, error } = await supabase
      .from('movies')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching movie:', error);
    return null;
  }
}

// ─── Add Movie ───────────────────────────────────────────────────────────────
export async function addMovie(movieData) {
  try {
    const { data, error } = await supabase
      .from('movies')
      .insert([
        {
          ...movieData,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ])
      .select();

    if (error) throw error;
    return data[0];
  } catch (error) {
    throw new Error(error.message || 'Failed to add movie');
  }
}

// ─── Update Movie ────────────────────────────────────────────────────────────
export async function updateMovie(id, updates) {
  try {
    const { data, error } = await supabase
      .from('movies')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select();

    if (error) throw error;
    return data[0];
  } catch (error) {
    throw new Error(error.message || 'Failed to update movie');
  }
}

// ─── Delete Movie ────────────────────────────────────────────────────────────
export async function deleteMovie(id) {
  try {
    const { error } = await supabase
      .from('movies')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  } catch (error) {
    throw new Error(error.message || 'Failed to delete movie');
  }
}

// ─── Upload Movie Image ──────────────────────────────────────────────────────
export async function uploadMovieImage(movieId, imageFile) {
  try {
    const fileExt = imageFile.name.split('.').pop();
    const fileName = `${movieId}-${Date.now()}.${fileExt}`;
    const filePath = `movie-posters/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('movie-images')
      .upload(filePath, imageFile);

    if (uploadError) throw uploadError;

    // Get public URL
    const { data } = supabase.storage
      .from('movie-images')
      .getPublicUrl(filePath);

    return data.publicUrl;
  } catch (error) {
    throw new Error(error.message || 'Failed to upload image');
  }
}
