import { Folder, Plus } from 'lucide-react';
import Navigation from '@/components/common/Navigation';
import Footer from '@/components/common/Footer';
import { Card, CardContent } from '@/components/ui/card';
import projectsData from '@/data/projects.json';
import type { Project } from '@/types/types';

const Projects = () => {
  const projects = projectsData as Project[];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 py-12 px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl xl:text-5xl font-bold">
              我的<span className="gradient-text">项目</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              探索我的项目作品和实践经验
            </p>
          </div>

          {/* Projects Grid or Empty State */}
          {projects.length > 0 ? (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {projects.map((project) => (
                <Card key={project.id} className="card-hover">
                  <CardContent className="p-6 space-y-4">
                    {project.image && (
                      <div className="aspect-video rounded-lg bg-secondary overflow-hidden">
                        <img 
                          src={project.image} 
                          alt={project.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold">{project.title}</h3>
                      <p className="text-muted-foreground">{project.description}</p>
                    </div>
                    {project.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span 
                            key={tag}
                            className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-dashed">
              <CardContent className="p-12 xl:p-16">
                <div className="text-center space-y-6">
                  <div className="flex justify-center">
                    <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center">
                      <Folder className="w-10 h-10 text-muted-foreground" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-semibold">暂无项目</h3>
                    <p className="text-muted-foreground max-w-md mx-auto">
                      我正在积累项目经验，未来会在这里展示我的作品和实践成果。
                      敬请期待！
                    </p>
                  </div>
                  <div className="flex justify-center pt-4">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary">
                      <Plus className="w-4 h-4" />
                      <span className="text-sm font-medium">项目开发中</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Info Card */}
          <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <CardContent className="p-8 text-center space-y-4">
              <h3 className="text-xl font-semibold">关于项目</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                我正在通过学习和实践来积累项目经验。
                未来，这里将展示我在数据分析、可视化和数字经济相关领域的项目作品。
                如果你有任何建议或合作想法，欢迎通过联系页面与我交流。
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Projects;
