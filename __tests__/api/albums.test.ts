import { fetchAlbums, fetchPhotosByIdAlbum } from '../../api/albums';
import api from '../../api/api';
import { Albums, Photos } from '../../types/albums';

jest.mock('../../api/api');

const mockedApi = api as jest.Mocked<typeof api>;

const mockAlbums: Albums[] = [
  { id: 1, userId: 1, title: 'Album One' },
  { id: 2, userId: 1, title: 'Album Two' },
];

const mockPhotos: Photos[] = [
  {
    id: 1,
    albumId: 1,
    title: 'Photo 1',
    url: 'http://example.com/1.jpg',
    thumbnailUrl: 'http://example.com/thumb1.jpg',
  },
];

describe('albums API', () => {
  afterEach(() => jest.clearAllMocks());

  describe('fetchAlbums', () => {
    it('should call GET /albums', async () => {
      mockedApi.get.mockResolvedValue({ data: mockAlbums });
      const result = await fetchAlbums();
      expect(mockedApi.get).toHaveBeenCalledWith('/albums');
      expect(result.data).toEqual(mockAlbums);
    });
  });

  describe('fetchPhotosByIdAlbum', () => {
    it('should call GET /albums/:id/photos', async () => {
      mockedApi.get.mockResolvedValue({ data: mockPhotos });
      const result = await fetchPhotosByIdAlbum('1');
      expect(mockedApi.get).toHaveBeenCalledWith('/albums/1/photos');
      expect(result.data).toEqual(mockPhotos);
    });
  });
});
