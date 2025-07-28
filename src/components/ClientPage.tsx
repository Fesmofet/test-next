'use client';

import { useHost } from "./HostProvider";
import { HostPreferences } from "../types/custom-context";
import { RenderStrategy } from "../services/render-strategy";
import { PostsService, Post } from "../services/posts-service";
import { useState, useEffect } from "react";
import { HostSpecificLayout } from "./HostSpecificLayout";
import { PostsContent } from "./PostsContent";

interface ClientPageProps {
  preferences: HostPreferences;
  renderStrategy: RenderStrategy;
}

export function ClientPage({ preferences: initialPreferences, renderStrategy }: ClientPageProps) {
  const { preferences, loading } = useHost();
  const [posts, setPosts] = useState<Post[]>([]);
  const [postsLoading, setPostsLoading] = useState(true);

  // Use initial preferences for SSR hydration, fallback to client preferences
  const currentPreferences = preferences || initialPreferences;

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const postsService = new PostsService();
        const fetchedPosts = await postsService.getPosts(6);
        setPosts(fetchedPosts);
      } catch (error) {
        console.error('Failed to fetch posts:', error);
      } finally {
        setPostsLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading && !currentPreferences) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <HostSpecificLayout 
      preferences={currentPreferences} 
      renderStrategy={renderStrategy}
      isBot={false}
    >
      <PostsContent 
        posts={posts}
        preferences={currentPreferences}
        postsLoading={postsLoading}
      />
    </HostSpecificLayout>
  );
} 