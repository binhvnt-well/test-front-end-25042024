import { fetchPosts, fetchDetailPost, fetchCommentByIdPost } from '../../api/posts';
import api from '../../api/api';
import { Posts, Comment } from '../../types/posts';

jest.mock('../../api/api');

const mockedApi = api as jest.Mocked<typeof api>;

const mockPosts: Posts[] = [
  { id: 1, userId: 1, title: 'Title 1', body: 'Body 1' },
  { id: 2, userId: 1, title: 'Title 2', body: 'Body 2' },
];

const mockComments: Comment[] = [{ id: 1, postId: 1, name: 'Alice', email: 'alice@example.com', body: 'Great post!' }];

describe('posts API', () => {
  afterEach(() => jest.clearAllMocks());

  describe('fetchPosts', () => {
    it('should call GET /posts with limit param', async () => {
      mockedApi.get.mockResolvedValue({ data: mockPosts });
      const result = await fetchPosts('10');
      expect(mockedApi.get).toHaveBeenCalledWith('/posts?_limit=10');
      expect(result.data).toEqual(mockPosts);
    });
  });

  describe('fetchDetailPost', () => {
    it('should call GET /posts/:id', async () => {
      mockedApi.get.mockResolvedValue({ data: mockPosts[0] });
      const result = await fetchDetailPost('1');
      expect(mockedApi.get).toHaveBeenCalledWith('/posts/1');
      expect(result.data).toEqual(mockPosts[0]);
    });
  });

  describe('fetchCommentByIdPost', () => {
    it('should call GET /posts/:id/comments', async () => {
      mockedApi.get.mockResolvedValue({ data: mockComments });
      const result = await fetchCommentByIdPost('1');
      expect(mockedApi.get).toHaveBeenCalledWith('/posts/1/comments');
      expect(result.data).toEqual(mockComments);
    });
  });
});
