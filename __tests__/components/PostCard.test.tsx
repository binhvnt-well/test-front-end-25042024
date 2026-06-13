import React from 'react';
import { render, screen } from '@testing-library/react';
import PostCard from '../../components/posts/postCard.component';
import { Posts } from '../../types/posts';

const mockPost: Posts = {
  id: 1,
  userId: 1,
  title: 'Test Post Title',
  body: 'Test post body content',
};

describe('PostCard', () => {
  it('renders post title', () => {
    render(<PostCard post={mockPost} />);
    expect(screen.getByText('Test Post Title')).toBeInTheDocument();
  });

  it('renders post body', () => {
    render(<PostCard post={mockPost} />);
    expect(screen.getByText('Test post body content')).toBeInTheDocument();
  });

  it('has link to post detail page', () => {
    render(<PostCard post={mockPost} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', 'posts/1');
  });
});
