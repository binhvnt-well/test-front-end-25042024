import React, { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { useAppSelector, useAppDispatch } from 'redux/store';
import { storePosts } from '@/base/redux/reducers/posts.reducer';
import { fetchPosts } from '@/api/posts';
import PostCard from './postCard.component';
import Loading from '../loader/index.component';

const DEFAULT_LIMIT = 10;

export default function PostsComponent() {
  const dispatch = useAppDispatch();
  const posts = useAppSelector((state) => state.posts.posts);
  const [limit, setLimit] = useState(DEFAULT_LIMIT);
  const [loading, setLoading] = useState(false);
  const [allLoaded, setAllLoaded] = useState(false);

  const loadPosts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchPosts(`${limit}`);
      dispatch(storePosts(res.data));
      if (limit >= res.data.length) {
        setAllLoaded(true);
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
      toast.error('Error fetching data');
    } finally {
      setLoading(false);
    }
  }, [limit, dispatch]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const handleScroll = useCallback(() => {
    if (
      window.innerHeight + document.documentElement.scrollTop >= document.documentElement.offsetHeight - 100 &&
      !allLoaded &&
      !loading
    ) {
      setLimit((prev) => prev + DEFAULT_LIMIT);
    }
  }, [allLoaded, loading]);

  useEffect(() => {
    if (allLoaded) return undefined;
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [allLoaded, handleScroll]);

  return (
    <main className="posts-page">
      <h1 className="text-center mb-3">List Posts</h1>
      <div role="list">
        {Array.isArray(posts) && posts.map((post) => <PostCard key={post.id} post={post} />)}
        {loading && <Loading />}
      </div>
    </main>
  );
}
