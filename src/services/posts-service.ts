export interface Post {
  id: number;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  tags: string[];
  readTime: number;
  imageUrl?: string;
}

export class PostsService {
  private cache = new Map<string, Post[]>();
  private cacheTTL = 5 * 60 * 1000; // 5 minutes
  private cacheExpiry = new Map<string, number>();

  async getPosts(limit: number = 10, offset: number = 0): Promise<Post[]> {
    const cacheKey = `posts_${limit}_${offset}`;
    
    if (this.isCacheValid(cacheKey)) {
      return this.cache.get(cacheKey)!;
    }

    const posts = await this.fetchPosts(limit, offset);
    this.setCache(cacheKey, posts);
    
    return posts;
  }

  async getPost(id: number): Promise<Post | null> {
    const cacheKey = `post_${id}`;
    
    if (this.isCacheValid(cacheKey)) {
      return this.cache.get(cacheKey)![0] || null;
    }

    const post = await this.fetchPost(id);
    if (post) {
      this.setCache(cacheKey, [post]);
    }
    
    return post;
  }

  private async fetchPosts(limit: number, offset: number): Promise<Post[]> {
    // Simulate API call with mock data
    await new Promise(resolve => setTimeout(resolve, 100)); // Simulate network delay
    
    const mockPosts: Post[] = [
      {
        id: 1,
        title: "Building the Future of Web Applications",
        content: "The landscape of web development is constantly evolving. With the rise of frameworks like Next.js, React, and Vue, developers now have powerful tools to create dynamic, responsive applications that provide exceptional user experiences...",
        excerpt: "Explore how modern frameworks are revolutionizing web development and what the future holds for web applications.",
        author: "Alex Chen",
        publishedAt: "2024-01-15T10:00:00Z",
        tags: ["web-development", "nextjs", "react", "future"],
        readTime: 5,
        imageUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop"
      },
      {
        id: 2,
        title: "Multi-Tenant Architecture Best Practices",
        content: "Multi-tenant applications are becoming increasingly popular as businesses look to maximize resource utilization and reduce costs. However, designing a robust multi-tenant architecture requires careful consideration of several key factors...",
        excerpt: "Learn the essential principles and patterns for building scalable multi-tenant applications.",
        author: "Sarah Johnson",
        publishedAt: "2024-01-14T14:30:00Z",
        tags: ["architecture", "multi-tenant", "scalability", "best-practices"],
        readTime: 8,
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop"
      },
      {
        id: 3,
        title: "Performance Optimization in Next.js",
        content: "Performance is crucial for user experience and SEO. Next.js provides several built-in optimizations, but understanding how to leverage them effectively can make the difference between a fast and slow application...",
        excerpt: "Discover advanced techniques for optimizing Next.js applications for maximum performance.",
        author: "Mike Rodriguez",
        publishedAt: "2024-01-13T09:15:00Z",
        tags: ["nextjs", "performance", "optimization", "seo"],
        readTime: 6,
        imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop"
      },
      {
        id: 4,
        title: "The Rise of Edge Computing",
        content: "Edge computing is transforming how we think about application architecture. By bringing computation closer to users, we can achieve lower latency and better performance...",
        excerpt: "Understand how edge computing is changing the landscape of modern web applications.",
        author: "Emily Watson",
        publishedAt: "2024-01-12T16:45:00Z",
        tags: ["edge-computing", "architecture", "performance", "cloud"],
        readTime: 7,
        imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop"
      },
      {
        id: 5,
        title: "TypeScript for Modern Web Development",
        content: "TypeScript has become the standard for large-scale JavaScript applications. Its type system helps catch errors early and provides better developer experience...",
        excerpt: "Master TypeScript fundamentals and advanced patterns for building robust web applications.",
        author: "David Kim",
        publishedAt: "2024-01-11T11:20:00Z",
        tags: ["typescript", "javascript", "development", "best-practices"],
        readTime: 4,
        imageUrl: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop"
      }
    ];

    return mockPosts.slice(offset, offset + limit);
  }

  private async fetchPost(id: number): Promise<Post | null> {
    const posts = await this.fetchPosts(10, 0);
    return posts.find(post => post.id === id) || null;
  }

  private isCacheValid(cacheKey: string): boolean {
    const expiry = this.cacheExpiry.get(cacheKey);
    return expiry ? Date.now() < expiry : false;
  }

  private setCache(cacheKey: string, data: Post[]): void {
    this.cache.set(cacheKey, data);
    this.cacheExpiry.set(cacheKey, Date.now() + this.cacheTTL);
  }

  clearCache(): void {
    this.cache.clear();
    this.cacheExpiry.clear();
  }
} 