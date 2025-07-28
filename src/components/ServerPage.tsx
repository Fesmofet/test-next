import { HostPreferences } from "../types/custom-context";
import { RenderStrategy } from "../services/render-strategy";
import { PostsService } from "../services/posts-service";
import { HostSpecificLayout } from "./HostSpecificLayout";
import { PostsContent } from "./PostsContent";

interface ServerPageProps {
  preferences: HostPreferences;
  isBot: boolean;
  renderStrategy: RenderStrategy;
}

export async function ServerPage({ preferences, isBot, renderStrategy }: ServerPageProps) {
  // Fetch posts server-side for bots
  const postsService = new PostsService();
  const posts = await postsService.getPosts(6);

  return (
    <HostSpecificLayout 
      preferences={preferences} 
      renderStrategy={renderStrategy}
      isBot={isBot}
    >
      <PostsContent 
        posts={posts}
        preferences={preferences}
        isBot={isBot}
      />
    </HostSpecificLayout>
  );
} 