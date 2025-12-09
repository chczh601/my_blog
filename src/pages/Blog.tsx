import { Link } from 'react-router-dom';
import { Calendar, Tag, ArrowRight } from 'lucide-react';
import Navigation from '@/components/common/Navigation';
import Footer from '@/components/common/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import blogData from '@/data/blog.json';
import type { BlogPost } from '@/types/types';

const Blog = () => {
  const posts = blogData as BlogPost[];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 py-12 px-4">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl xl:text-5xl font-bold">
              我的<span className="gradient-text">博客</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              分享数字经济学习心得和个人成长思考
            </p>
          </div>

          {/* Blog Posts */}
          <div className="space-y-6">
            {posts.map((post) => (
              <Card key={post.id} className="card-hover">
                <CardContent className="p-0">
                  <div className="grid grid-cols-1 xl:grid-cols-3 gap-0">
                    {/* Image */}
                    {post.image && (
                      <div className="xl:col-span-1">
                        <Link to={`/blog/${post.id}`}>
                          <div className="aspect-video xl:aspect-square overflow-hidden rounded-t-xl xl:rounded-l-xl xl:rounded-tr-none">
                            <img 
                              src={post.image} 
                              alt={post.title}
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        </Link>
                      </div>
                    )}
                    
                    {/* Content */}
                    <div className={`p-6 xl:p-8 ${post.image ? 'xl:col-span-2' : 'xl:col-span-3'}`}>
                      <div className="space-y-4">
                        {/* Post Header */}
                        <div className="space-y-3">
                          <Link to={`/blog/${post.id}`}>
                            <h2 className="text-2xl xl:text-3xl font-bold hover:text-primary transition-colors">
                              {post.title}
                            </h2>
                          </Link>
                          
                          {/* Meta Info */}
                          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              <span>{formatDate(post.date)}</span>
                            </div>
                            {post.tags.length > 0 && (
                              <div className="flex items-center gap-2">
                                <Tag className="w-4 h-4" />
                                <div className="flex flex-wrap gap-2">
                                  {post.tags.map((tag) => (
                                    <span 
                                      key={tag}
                                      className="px-2 py-1 text-xs font-medium rounded-md bg-primary/10 text-primary"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Summary */}
                        <p className="text-muted-foreground leading-relaxed">
                          {post.summary}
                        </p>

                        {/* Read More Button */}
                        <div className="pt-2">
                          <Button asChild variant="ghost" className="group">
                            <Link to={`/blog/${post.id}`}>
                              阅读全文
                              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Empty State (if no posts) */}
          {posts.length === 0 && (
            <Card className="border-dashed">
              <CardContent className="p-12 xl:p-16 text-center space-y-4">
                <div className="text-6xl mb-4">📝</div>
                <h3 className="text-2xl font-semibold">暂无文章</h3>
                <p className="text-muted-foreground">
                  敬请期待更多精彩内容
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
