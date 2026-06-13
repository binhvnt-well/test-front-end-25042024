import postsReducer, { storePosts } from '../../redux/reducers/posts.reducer';
import { PostState } from '../../types/reducer-states';
import { Posts } from '../../types/posts';

const mockPosts: Posts[] = [
  { id: 1, userId: 1, title: 'Post One', body: 'Body one' },
  { id: 2, userId: 1, title: 'Post Two', body: 'Body two' },
];

describe('postsReducer', () => {
  const initialState: PostState = { posts: undefined };

  it('should return initial state', () => {
    expect(postsReducer(undefined, { type: '@@INIT' })).toEqual(initialState);
  });

  it('should store posts array', () => {
    const state = postsReducer(initialState, storePosts(mockPosts));
    expect(state.posts).toEqual(mockPosts);
    expect(state.posts).toHaveLength(2);
  });

  it('should replace existing posts', () => {
    const prevState: PostState = { posts: mockPosts };
    const newPosts: Posts[] = [{ id: 3, userId: 2, title: 'New Post', body: 'New body' }];
    const state = postsReducer(prevState, storePosts(newPosts));
    expect(state.posts).toEqual(newPosts);
    expect(state.posts).toHaveLength(1);
  });

  it('should store empty array', () => {
    const state = postsReducer(initialState, storePosts([]));
    expect(state.posts).toEqual([]);
  });
});
