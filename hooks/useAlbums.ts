import { useCallback, useEffect, useState } from 'react';

import { fetchAlbums, fetchPhotosByIdAlbum } from '@/api/albums';
import { Albums, Photos } from '@/base/types/albums';

export function useAlbums() {
  const [albums, setAlbums] = useState<Albums[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchAlbums();
        setAlbums(res.data);
      } catch (err) {
        console.error('Error fetching albums:', err);
        setError('Failed to load albums');
      }
    };
    load();
  }, []);

  const fetchPhotos = useCallback(async (albumId: string): Promise<Photos[]> => {
    setLoading(true);
    try {
      const res = await fetchPhotosByIdAlbum(albumId);
      return res.data;
    } catch (err) {
      console.error('Error fetching photos:', err);
      setError('Failed to load photos');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  return { albums, loading, error, fetchPhotos };
}
