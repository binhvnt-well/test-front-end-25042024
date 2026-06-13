import React from 'react';
import { renderHook, act } from '@testing-library/react';
import { useAlbums } from '../../hooks/useAlbums';
import * as albumsApi from '../../api/albums';
import { Albums, Photos } from '../../types/albums';

jest.mock('../../api/albums');

const mockAlbumsApi = albumsApi as jest.Mocked<typeof albumsApi>;

const mockAlbums: Albums[] = [
  { id: 1, userId: 1, title: 'Album One' },
  { id: 2, userId: 2, title: 'Album Two' },
];

const mockPhotos: Photos[] = [
  { id: 1, albumId: 1, title: 'Photo 1', url: 'http://ex.com/1.jpg', thumbnailUrl: 'http://ex.com/t1.jpg' },
];

describe('useAlbums', () => {
  afterEach(() => jest.clearAllMocks());

  it('loads albums on mount', async () => {
    mockAlbumsApi.fetchAlbums.mockResolvedValue({ data: mockAlbums } as never);
    const { result } = renderHook(() => useAlbums());
    await act(async () => {});
    expect(result.current.albums).toEqual(mockAlbums);
  });

  it('initially has no albums', () => {
    mockAlbumsApi.fetchAlbums.mockResolvedValue({ data: [] } as never);
    const { result } = renderHook(() => useAlbums());
    expect(result.current.albums).toBeNull();
  });

  it('fetchPhotos returns photos for an album', async () => {
    mockAlbumsApi.fetchAlbums.mockResolvedValue({ data: mockAlbums } as never);
    mockAlbumsApi.fetchPhotosByIdAlbum.mockResolvedValue({ data: mockPhotos } as never);
    const { result } = renderHook(() => useAlbums());
    await act(async () => {});

    let photos: Photos[] = [];
    await act(async () => {
      photos = await result.current.fetchPhotos('1');
    });
    expect(photos).toEqual(mockPhotos);
    expect(mockAlbumsApi.fetchPhotosByIdAlbum).toHaveBeenCalledWith('1');
  });

  it('sets error on fetch failure', async () => {
    mockAlbumsApi.fetchAlbums.mockRejectedValue(new Error('Network error'));
    const { result } = renderHook(() => useAlbums());
    await act(async () => {});
    expect(result.current.error).toBe('Failed to load albums');
  });
});
