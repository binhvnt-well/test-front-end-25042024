import React from 'react';
import { renderHook, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import postsReducer from '../../redux/reducers/posts.reducer';
import { usePosts } from '../../hooks/usePosts';
import * as postsApi from '../../api/posts';
import { Posts } from '../../types/posts';

jest.mock('../../api/posts');
jest.mock('react-toastify', () => ({ toast: { error: jest.fn() } }));

const mockPostsApi = postsApi as jest.Mocked<typeof postsApi>;

const mockPosts: Posts[] = [
  { id: 1, userId: 1, title: 'Post 1', body: 'Body 1' },
  { id: 2, userId: 1, title: 'Post 2', body: 'Body 2' },
];

const createWrapper = () => {
  const store = configureStore({ reducer: { posts: postsReducer } });
  const Wrapper = ({ children }: { children: React.ReactNode }) => <Provider store={store}>{children}</Provider>;
  return Wrapper;
};

describe('usePosts', () => {
  afterEach(() => jest.clearAllMocks());

  it('initially has no posts and is not loading', () => {
    mockPostsApi.fetchPosts.mockResolvedValue({ data: [] } as never);
    const { result } = renderHook(() => usePosts(), { wrapper: createWrapper() });
    expect(result.current.posts).toBeUndefined();
  });

  it('loads posts on mount', async () => {
    mockPostsApi.fetchPosts.mockResolvedValue({ data: mockPosts } as never);
    const { result } = renderHook(() => usePosts(), { wrapper: createWrapper() });
    await act(async () => {});
    expect(result.current.posts).toEqual(mockPosts);
    expect(result.current.loading).toBe(false);
  });

  it('sets allLoaded when returned posts < limit', async () => {
    const fewPosts = [mockPosts[0]];
    mockPostsApi.fetchPosts.mockResolvedValue({ data: fewPosts } as never);
    const { result } = renderHook(() => usePosts(), { wrapper: createWrapper() });
    await act(async () => {});
    expect(result.current.allLoaded).toBe(true);
  });
});
