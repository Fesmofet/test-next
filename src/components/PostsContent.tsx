import { Post } from "../services/posts-service";
import { PostsList } from "./PostsList";
import { HostPreferences } from "../types/custom-context";

interface PostsContentProps {
  posts: Post[];
  preferences: HostPreferences;
  isBot?: boolean;
  postsLoading?: boolean;
}

export function PostsContent({ posts, preferences, isBot = false, postsLoading = false }: PostsContentProps) {
  return (
    <>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Latest Posts</h2>
        <p className="text-gray-600">Discover insights and stories from our community</p>
        {isBot && (
          <p className="text-sm text-gray-500 mt-2">
            <strong>Server-Side Rendered</strong> for optimal SEO and crawler compatibility
          </p>
        )}
      </div>

      {postsLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-md p-6 animate-pulse">
              <div className="h-48 bg-gray-200 rounded mb-4"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded mb-2 w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      ) : (
        <PostsList
          posts={posts}
          theme={preferences?.theme}
          primaryColor={preferences?.branding.primaryColor}
          layout={preferences?.layout}
        />
      )}

      {/* Features Section */}
      {preferences?.features && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Platform Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {preferences.features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md border-l-4"
                style={{ borderLeftColor: preferences?.branding.primaryColor }}
              >
                <h3 className="font-semibold text-gray-900 mb-2">{feature}</h3>
                <p className="text-gray-600 text-sm">
                  Enhanced functionality for better user experience
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
} 