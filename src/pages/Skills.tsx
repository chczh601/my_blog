import { 
  FileText, 
  Table, 
  Presentation, 
  Database, 
  BarChart, 
  TrendingUp, 
  PieChart, 
  LineChart, 
  Edit, 
  Layout 
} from 'lucide-react';
import Navigation from '@/components/common/Navigation';
import Footer from '@/components/common/Footer';
import { Card, CardContent } from '@/components/ui/card';
import skillsData from '@/data/skills.json';
import type { Skill } from '@/types/types';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  FileText,
  Table,
  Presentation,
  Database,
  BarChart,
  TrendingUp,
  PieChart,
  LineChart,
  Edit,
  Layout,
};

const Skills = () => {
  const skills = skillsData as Skill[];
  
  const categories = Array.from(new Set(skills.map(skill => skill.category)));

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 py-12 px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl xl:text-5xl font-bold">
              我的<span className="gradient-text">技能</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              这些是我在学习和实践中掌握的技能
            </p>
          </div>

          {/* Skills by Category */}
          <div className="space-y-8">
            {categories.map((category) => {
              const categorySkills = skills.filter(skill => skill.category === category);
              
              return (
                <Card key={category}>
                  <CardContent className="p-6 xl:p-8">
                    <h2 className="text-2xl font-bold mb-6">{category}</h2>
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                      {categorySkills.map((skill) => {
                        const Icon = skill.icon ? iconMap[skill.icon] : null;
                        
                        return (
                          <div key={skill.name} className="space-y-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                {Icon && (
                                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                    <Icon className="w-5 h-5 text-primary" />
                                  </div>
                                )}
                                <span className="font-semibold">{skill.name}</span>
                              </div>
                              {skill.level && (
                                <span className="text-sm font-medium text-primary">
                                  {skill.level}%
                                </span>
                              )}
                            </div>
                            {skill.level && (
                              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full transition-all duration-1000 ease-out"
                                  style={{ width: `${skill.level}%` }}
                                />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Additional Info */}
          <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <CardContent className="p-8 text-center space-y-4">
              <h3 className="text-xl font-semibold">持续学习中</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                技能的掌握是一个持续的过程。我相信通过不断的学习和实践，
                能够在数字经济和数据分析领域不断提升自己的能力。
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Skills;
