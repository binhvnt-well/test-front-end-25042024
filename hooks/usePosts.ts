import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { useAppSelector, useAppDispatch } from 'redux/store';
import { storePosts } from '@/base/redux/reducers/posts.reducer';
import { fetchPosts } from '@/api/posts';

const DEFAULT_LIMIT = 10;

export function usePosts() {
  const dispatch = useAppDispatch();
  const posts = useAppSelector((state) => state.posts.posts);
  const [limit, setLimit] = useState(DEFAULT_LIMIT);
  const [loading, setLoading] = useState(false);
  const [allLoaded, setAllLoaded] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchPosts(`${limit}`);
      dispatch(storePosts(res.data));
      if (limit >= res.data.length) {
        setAllLoaded(true);
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
      toast.error('Error fetching posts');
    } finally {
      setLoading(false);
    }
  }, [limit, dispatch]);

  useEffect(() => {
    load();
  }, [load]);

  const loadMore = useCallback(() => {
    if (!allLoaded && !loading) {
      setLimit((prev) => prev + DEFAULT_LIMIT);
    }
  }, [allLoaded, loading]);

  return { posts, loading, allLoaded, loadMore };
}
