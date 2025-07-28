import { Post } from '../services/posts-service';
import { PostCard } from './PostCard';

interface PostsListProps {
  posts: Post[];
  theme?: string;
  primaryColor?: string;
  layout?: string;
}

export function PostsList({ posts, theme = 'default', primaryColor = '#3b82f6', layout = 'grid' }: PostsListProps) {
  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 text-lg">No posts found</div>
        <p className="text-gray-400 mt-2">Check back later for new content</p>
      </div>
    );
  }

  const gridClass = layout === 'grid' 
    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
    : 'space-y-6';

  return (
    <div className={gridClass}>
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          theme={theme}
          primaryColor={primaryColor}
        />
      ))}
    </div>
  );
} 