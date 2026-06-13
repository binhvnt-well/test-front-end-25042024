import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import { toast } from 'react-toastify';
import { useForm } from 'react-hook-form';
import { Form } from 'react-bootstrap';

import { fetchDetailPost, fetchCommentByIdPost } from '@/api/posts';
import PostCard from './postCard.component';
import { Posts, Comment } from '@/base/types/posts';
import Loading from '../loader/index.component';
import Textarea from '../input/typing/Textarea';

type FormComment = {
  body: string;
};

export default function PostDetailComponent() {
  const [postDetail, setPostDetail] = useState<Posts | undefined>();
  const [comments, setComments] = useState<Comment[]>([]);
  const router = useRouter();
  const { id } = router.query;

  const loadPost = useCallback(async () => {
    try {
      const res = await fetchDetailPost(`${id}`);
      setPostDetail(res?.data);
    } catch {
      toast.error('Error fetching data');
      router.push('/posts');
    }
  }, [id, router]);

  const loadComments = useCallback(async () => {
    try {
      const res = await fetchCommentByIdPost(`${id}`);
      setComments(res.data);
    } catch (error) {
      console.error('Error fetching comments:', error);
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      loadPost();
      loadComments();
    }
  }, [id, loadPost, loadComments]);

  const { handleSubmit, control, reset } = useForm<FormComment>();

  const onComment = useCallback(
    (formData: FormComment) => {
      const newComment: Comment = {
        id: comments.length + 1,
        postId: postDetail?.id ?? 0,
        email: '',
        name: 'Current User',
        body: formData.body,
      };
      setComments((prev) => [...prev, newComment]);
      reset();
    },
    [comments.length, postDetail?.id, reset],
  );

  const handleKeyPress = useCallback(
    (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        handleSubmit(onComment)();
      }
    },
    [handleSubmit, onComment],
  );

  if (!postDetail) {
    return <Loading />;
  }

  return (
    <div className="post-detail-page">
      <h1 className="text-center">Post Detail</h1>
      <div className="mt-4 mb-4">
        <PostCard post={postDetail} />
      </div>
      <section aria-label="Comments">
        <div className="be-comment-block">
          <h2 className="comments-title">Comments ({comments.length})</h2>
          <div className="be-comment" role="list">
            {comments.map((comment) => (
              <div key={comment.id} className="d-flex" role="listitem">
                <div className="be-img-comment">
                  <Image
                    width={30}
                    height={30}
                    src="https://bootdey.com/img/Content/avatar/avatar1.png"
                    alt={`${comment.name} avatar`}
                    className="be-ava-comment"
                  />
                </div>
                <div className="be-comment-content">
                  <span className="be-comment-name">{comment.name}</span>
                  <p className="be-comment-text">{comment.body}</p>
                </div>
              </div>
            ))}
          </div>
          <Form
            onSubmit={handleSubmit(onComment)}
            className="d-flex flex-column w-100 gap-24px mt-4"
            aria-label="Add comment"
          >
            <Form.Group controlId="body">
              <Form.Label className="visually-hidden">Your comment</Form.Label>
              <Textarea
                control={control}
                name="body"
                type="text"
                placeholder="Write a comment..."
                data-testid="comment_input"
                onKeyPress={handleKeyPress}
              />
            </Form.Group>
            <button type="submit" className="btn btn-primary pull-right">
              Comment
            </button>
          </Form>
        </div>
      </section>
    </div>
  );
}
