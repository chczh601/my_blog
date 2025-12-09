import { Mail, MapPin, GraduationCap, Heart } from 'lucide-react';
import Navigation from '@/components/common/Navigation';
import Footer from '@/components/common/Footer';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 py-12 px-4">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl xl:text-5xl font-bold">
              关于 <span className="gradient-text">Mei</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              一个热爱数字经济、追求成长的年轻人
            </p>
          </div>

          {/* Profile Section */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Photo Placeholder */}
            <div className="xl:col-span-1">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <div className="text-center space-y-2">
                  <div className="text-6xl">👤</div>
                  <p className="text-sm text-muted-foreground">个人照片</p>
                </div>
              </div>
            </div>

            {/* Info Cards */}
            <div className="xl:col-span-2 space-y-4">
              <Card>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <GraduationCap className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">教育背景</h3>
                      <p className="text-muted-foreground">数字经济专业在读</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">联系邮箱</h3>
                      <p className="text-muted-foreground">chczh601@gmail.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">年龄</h3>
                      <p className="text-muted-foreground">19岁</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Introduction */}
          <Card>
            <CardContent className="p-8 space-y-6">
              <h2 className="text-2xl font-bold">个人简介</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  你好！我是Mei，一名19岁的数字经济专业学生。在这个数字化转型的时代，
                  我对数据的力量和数字经济的发展充满了好奇和热情。
                </p>
                <p>
                  我的学习之旅始于对数据分析的兴趣。从Excel的基础操作到SQL数据库查询，
                  从SPSS统计分析到Power BI和Tableau的数据可视化，每一步都让我对这个领域有了更深的理解。
                  我相信，数据不仅仅是冰冷的数字，它们背后蕴含着丰富的洞察和价值。
                </p>
                <p>
                  除了技术技能的学习，我也热衷于关注数字经济的发展趋势、体验各种科技产品，
                  并通过内容创作来记录自己的成长历程。我认为，在这个快速变化的时代，
                  保持学习和探索的心态至关重要。
                </p>
                <p>
                  创建这个博客网站，是希望能够有一个平台来分享我的学习心得、项目经验和成长思考。
                  同时，我也期待能够与更多志同道合的朋友交流，互相学习，共同进步。
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Interests */}
          <Card>
            <CardContent className="p-8 space-y-6">
              <div className="flex items-center gap-2">
                <Heart className="w-6 h-6 text-accent" />
                <h2 className="text-2xl font-bold">兴趣方向</h2>
              </div>
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h3 className="font-semibold mb-2">📊 数字经济趋势</h3>
                  <p className="text-sm text-muted-foreground">
                    关注数字经济的发展动态，研究新兴商业模式和技术应用
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h3 className="font-semibold mb-2">📈 数据应用</h3>
                  <p className="text-sm text-muted-foreground">
                    探索数据分析和可视化在实际场景中的应用价值
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h3 className="font-semibold mb-2">💻 科技产品体验</h3>
                  <p className="text-sm text-muted-foreground">
                    体验和评测各类数字产品，了解用户体验设计
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h3 className="font-semibold mb-2">✨ 个人成长记录</h3>
                  <p className="text-sm text-muted-foreground">
                    通过写作和分享来记录学习历程和成长感悟
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
