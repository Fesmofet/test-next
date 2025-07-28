import Image from 'next/image';
import { Post } from '../services/posts-service';

interface PostCardProps {
  post: Post;
  theme?: string;
  primaryColor?: string;
}

export function PostCard({ post, theme = 'default', primaryColor = '#3b82f6' }: PostCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {post.imageUrl && (
        <div className="relative h-48 w-full">
          <Image
            src={post.imageUrl}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      )}
      
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          {post.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs font-medium rounded-full"
              style={{
                backgroundColor: `${primaryColor}20`,
                color: primaryColor
              }}
            >
              {tag}
            </span>
          ))}
          {post.tags.length > 2 && (
            <span className="text-xs text-gray-500">+{post.tags.length - 2} more</span>
          )}
        </div>

        <h2 className="text-xl font-bold mb-2 line-clamp-2 hover:line-clamp-none transition-all">
          {post.title}
        </h2>
        
        <p className="text-gray-600 mb-4 line-clamp-3">
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-4">
            <span>{post.author}</span>
            <span>•</span>
            <span>{formatDate(post.publishedAt)}</span>
          </div>
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {post.readTime} min read
          </span>
        </div>
      </div>
    </article>
  );
} 