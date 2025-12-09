import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/common/Navigation';
import Footer from '@/components/common/Footer';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 xl:py-32 px-4 overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 -z-10" />
          
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">欢迎来到我的个人空间</span>
              </div>
              
              {/* Main heading */}
              <h1 className="text-4xl xl:text-6xl font-bold tracking-tight">
                你好，我是 <span className="gradient-text">Mei</span>
              </h1>
              
              {/* Description */}
              <p className="text-lg xl:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                19岁 · 数字经济专业学生
                <br />
                热爱数据分析、科技产品体验和个人成长记录
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col xl:flex-row items-center justify-center gap-4 pt-4">
                <Button asChild size="lg" className="w-full xl:w-auto">
                  <Link to="/about">
                    了解更多
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full xl:w-auto">
                  <Link to="/blog">查看博客</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Links Section */}
        <section className="py-16 px-4 bg-secondary/30">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Skills Card */}
              <Link to="/skills" className="group">
                <div className="p-6 rounded-2xl bg-card border border-border card-hover">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <span className="text-2xl">💡</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">技能展示</h3>
                  <p className="text-muted-foreground">
                    数据分析、可视化制作、办公软件等专业技能
                  </p>
                </div>
              </Link>

              {/* Projects Card */}
              <Link to="/projects" className="group">
                <div className="p-6 rounded-2xl bg-card border border-border card-hover">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <span className="text-2xl">🚀</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">项目作品</h3>
                  <p className="text-muted-foreground">
                    探索我的项目和实践经验
                  </p>
                </div>
              </Link>

              {/* Blog Card */}
              <Link to="/blog" className="group">
                <div className="p-6 rounded-2xl bg-card border border-border card-hover">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <span className="text-2xl">✍️</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">博客文章</h3>
                  <p className="text-muted-foreground">
                    分享数字经济学习心得和成长思考
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* About Preview Section */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-3xl xl:text-4xl font-bold">关于我</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              我是一名对数字经济充满热情的学生，专注于数据分析和可视化领域。
              我相信数据的力量，也热衷于通过科技产品体验和内容创作来记录自己的成长历程。
              在这个快速变化的数字时代，我希望能够不断学习、探索，并与更多志同道合的朋友交流分享。
            </p>
            <Button asChild variant="outline" size="lg">
              <Link to="/contact">联系我</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
