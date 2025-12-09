import { useParams, Link, Navigate } from 'react-router-dom';
import { Calendar, Tag, ArrowLeft } from 'lucide-react';
import React from 'react';
import Navigation from '@/components/common/Navigation';
import Footer from '@/components/common/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import blogData from '@/data/blog.json';
import type { BlogPost } from '@/types/types';

const BlogDetail = () => {
  const { id } = useParams<{ id: string }>();
  const posts = blogData as BlogPost[];
  const post = posts.find(p => p.id === id);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const renderMarkdown = (content: string) => {
    const lines = content.split('\n');
    const elements: React.ReactElement[] = [];
    let currentList: string[] = [];
    let key = 0;

    const flushList = () => {
      if (currentList.length > 0) {
        elements.push(
          <ul key={`list-${key++}`} className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
            {currentList.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        );
        currentList = [];
      }
    };

    lines.forEach((line, idx) => {
      if (line.startsWith('# ')) {
        flushList();
        elements.push(
          <h1 key={`h1-${idx}`} className="text-3xl xl:text-4xl font-bold mt-8 mb-4">
            {line.substring(2)}
          </h1>
        );
      } else if (line.startsWith('## ')) {
        flushList();
        elements.push(
          <h2 key={`h2-${idx}`} className="text-2xl xl:text-3xl font-bold mt-6 mb-3">
            {line.substring(3)}
          </h2>
        );
      } else if (line.startsWith('### ')) {
        flushList();
        elements.push(
          <h3 key={`h3-${idx}`} className="text-xl xl:text-2xl font-semibold mt-4 mb-2">
            {line.substring(4)}
          </h3>
        );
      } else if (line.startsWith('- ')) {
        currentList.push(line.substring(2));
      } else if (line.startsWith('---')) {
        flushList();
        elements.push(
          <hr key={`hr-${idx}`} className="my-8 border-border" />
        );
      } else if (line.trim() === '') {
        flushList();
      } else if (line.startsWith('*') && line.endsWith('*') && !line.includes('**')) {
        flushList();
        elements.push(
          <p key={`em-${idx}`} className="text-muted-foreground italic my-4">
            {line.substring(1, line.length - 1)}
          </p>
        );
      } else {
        flushList();
        const processedLine = line
          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          .replace(/\*(.*?)\*/g, '<em>$1</em>');
        
        elements.push(
          <p 
            key={`p-${idx}`} 
            className="text-muted-foreground leading-relaxed my-4"
            dangerouslySetInnerHTML={{ __html: processedLine }}
          />
        );
      }
    });

    flushList();
    return elements;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 py-12 px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Back Button */}
          <Button asChild variant="ghost">
            <Link to="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              返回博客列表
            </Link>
          </Button>

          {/* Article */}
          <Card>
            <CardContent className="p-6 xl:p-12">
              <article className="space-y-6">
                {/* Header */}
                <div className="space-y-4 pb-6 border-b border-border">
                  <h1 className="text-3xl xl:text-4xl font-bold leading-tight">
                    {post.title}
                  </h1>
                  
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

                {/* Featured Image */}
                {post.image && (
                  <div className="my-8">
                    <div className="aspect-video rounded-xl overflow-hidden">
                      <img 
                        src={post.image} 
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                )}

                {/* Content */}
                <div className="prose prose-lg max-w-none">
                  {renderMarkdown(post.content)}
                </div>
              </article>
            </CardContent>
          </Card>

          {/* Back Button (Bottom) */}
          <div className="flex justify-center">
            <Button asChild variant="outline" size="lg">
              <Link to="/blog">
                <ArrowLeft className="mr-2 h-4 w-4" />
                返回博客列表
              </Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BlogDetail;
