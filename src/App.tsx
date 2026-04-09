import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { 
  BookOpen, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  Circle, 
  Menu, 
  LayoutDashboard, 
  TrendingUp, 
  Target, 
  Briefcase,
  Award,
  Clock,
  ArrowRight,
  Share2,
  Bookmark
} from 'lucide-react';
import { ebookData } from './content';
import { Chapter, Task, CaseStudy } from './types';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { cn } from '@/lib/utils';

export default function App() {
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const [isNavOpen, setIsNavOpen] = useState(false);

  const currentChapter = ebookData.chapters[currentChapterIndex];
  
  const totalTasks = useMemo(() => {
    return ebookData.chapters.reduce((acc, chapter) => acc + (chapter.tasks?.length || 0), 0);
  }, []);

  const progress = useMemo(() => {
    if (totalTasks === 0) return 0;
    return (completedTasks.length / totalTasks) * 100;
  }, [completedTasks, totalTasks]);

  const toggleTask = (taskId: string) => {
    setCompletedTasks(prev => 
      prev.includes(taskId) ? prev.filter(id => id !== taskId) : [...prev, taskId]
    );
  };

  const nextChapter = () => {
    if (currentChapterIndex < ebookData.chapters.length - 1) {
      setCurrentChapterIndex(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevChapter = () => {
    if (currentChapterIndex > 0) {
      setCurrentChapterIndex(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-paper">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-brand-primary/10 bg-brand-paper/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Sheet open={isNavOpen} onOpenChange={setIsNavOpen}>
              <SheetTrigger
                render={
                  <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-5 w-5" />
                  </Button>
                }
              />
              <SheetContent side="left" className="w-[300px] bg-brand-paper border-brand-primary/10">
                <div className="py-6">
                  <h2 className="text-xl font-display font-bold mb-6 px-4">Daftar Isi</h2>
                  <div className="space-y-1">
                    {ebookData.chapters.map((chapter, index) => (
                      <button
                        key={chapter.id}
                        onClick={() => {
                          setCurrentChapterIndex(index);
                          setIsNavOpen(false);
                        }}
                        className={cn(
                          "w-full text-left px-4 py-3 text-sm transition-colors rounded-lg",
                          currentChapterIndex === index 
                            ? "bg-brand-primary text-brand-paper font-medium" 
                            : "hover:bg-brand-primary/5 text-brand-primary/70"
                        )}
                      >
                        {chapter.title}
                      </button>
                    ))}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
            <div className="hidden md:flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-brand-accent" />
              <span className="font-display font-bold text-sm tracking-tight uppercase">
                {ebookData.title}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 flex-1 max-w-xs md:max-w-md mx-4">
            <div className="w-full flex flex-col gap-1">
              <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold opacity-50">
                <span>Progress Belajar</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-1 bg-brand-primary/10" />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <Bookmark className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex-1 container mx-auto px-4 py-8 md:py-12 flex gap-12">
        {/* Desktop Sidebar */}
        <aside className="hidden md:block w-64 shrink-0 sticky top-28 h-[calc(100vh-8rem)]">
          <ScrollArea className="h-full pr-4">
            <div className="space-y-6">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-widest text-brand-primary/40 mb-4">
                  Chapters
                </h2>
                <div className="space-y-2">
                  {ebookData.chapters.map((chapter, index) => (
                    <button
                      key={chapter.id}
                      onClick={() => setCurrentChapterIndex(index)}
                      className={cn(
                        "group flex items-start gap-3 w-full text-left p-2 rounded-lg transition-all",
                        currentChapterIndex === index 
                          ? "bg-brand-primary text-brand-paper shadow-lg shadow-brand-primary/10" 
                          : "hover:bg-brand-primary/5 text-brand-primary/60"
                      )}
                    >
                      <span className={cn(
                        "text-[10px] font-bold mt-1 w-5 h-5 flex items-center justify-center rounded-full border shrink-0",
                        currentChapterIndex === index ? "border-brand-paper/30" : "border-brand-primary/10"
                      )}>
                        {index + 1}
                      </span>
                      <span className="text-sm font-medium leading-tight">
                        {chapter.title.split(':').pop()?.trim() || chapter.title}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              
              <Separator className="bg-brand-primary/10" />
              
              <div className="p-4 rounded-xl bg-brand-accent/10 border border-brand-accent/20">
                <h3 className="text-xs font-bold text-brand-accent uppercase tracking-wider mb-2">
                  Pro Tip
                </h3>
                <p className="text-xs text-brand-primary/70 leading-relaxed">
                  Gunakan "Shadow Mode" untuk testing rahasia tanpa harus publish ke publik terlebih dahulu.
                </p>
              </div>
            </div>
          </ScrollArea>
        </aside>

        {/* Main Content */}
        <main className="flex-1 max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentChapter.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="space-y-12"
            >
              {/* Chapter Header */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-brand-accent text-brand-accent rounded-full px-3 py-0.5 text-[10px] uppercase font-bold tracking-widest">
                    Chapter {currentChapterIndex + 1}
                  </Badge>
                </div>
                <h1 className="text-4xl md:text-6xl font-display font-extrabold leading-[1.1] text-brand-primary">
                  {currentChapter.title}
                </h1>
                {currentChapter.subtitle && (
                  <p className="text-xl md:text-2xl font-medium text-brand-primary/60 italic">
                    {currentChapter.subtitle}
                  </p>
                )}
              </div>

              {/* Content */}
              <div className="markdown-body">
                <ReactMarkdown>{currentChapter.content}</ReactMarkdown>
              </div>

              {/* Visuals */}
              {currentChapter.visuals?.map((visual, idx) => (
                <div key={idx} className="my-12 p-6 bg-white rounded-2xl border border-brand-primary/5 shadow-sm">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-brand-primary/40 mb-6 flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" />
                    {visual.description}
                  </h3>
                  {visual.type === 'chart' && (
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={visual.data}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                          <XAxis 
                            dataKey="label" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 12, fill: '#888' }} 
                            dy={10}
                          />
                          <YAxis 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 12, fill: '#888' }} 
                          />
                          <Tooltip 
                            contentStyle={{ 
                              borderRadius: '12px', 
                              border: 'none', 
                              boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' 
                            }} 
                          />
                          <Line 
                            type="monotone" 
                            dataKey="value" 
                            stroke="#F27D26" 
                            strokeWidth={4} 
                            dot={{ r: 6, fill: '#F27D26', strokeWidth: 2, stroke: '#fff' }}
                            activeDot={{ r: 8 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </div>
              ))}

              {/* Case Studies */}
              {currentChapter.caseStudies && currentChapter.caseStudies.length > 0 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-display font-bold flex items-center gap-3">
                    <Award className="h-6 w-6 text-brand-accent" />
                    Case Studies
                  </h2>
                  <div className="grid gap-6">
                    {currentChapter.caseStudies.map((cs, idx) => (
                      <Card key={idx} className="border-brand-primary/10 bg-white overflow-hidden group">
                        <CardHeader className="bg-brand-primary/5 border-b border-brand-primary/5">
                          <CardTitle className="text-xl">{cs.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-6 space-y-4">
                          <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                              <div>
                                <h4 className="text-[10px] uppercase font-bold tracking-widest text-brand-primary/40 mb-1">Background</h4>
                                <p className="text-sm leading-relaxed">{cs.background}</p>
                              </div>
                              <div>
                                <h4 className="text-[10px] uppercase font-bold tracking-widest text-brand-primary/40 mb-1">The Dip</h4>
                                <p className="text-sm leading-relaxed">{cs.dip}</p>
                              </div>
                            </div>
                            <div className="space-y-4">
                              <div>
                                <h4 className="text-[10px] uppercase font-bold tracking-widest text-brand-primary/40 mb-1">Turning Point</h4>
                                <p className="text-sm leading-relaxed">{cs.turningPoint}</p>
                              </div>
                              <div>
                                <h4 className="text-[10px] uppercase font-bold tracking-widest text-brand-primary/40 mb-1">Scale</h4>
                                <p className="text-sm font-bold text-brand-accent">{cs.scale}</p>
                              </div>
                            </div>
                          </div>
                          <Separator className="bg-brand-primary/5" />
                          <div className="bg-brand-accent/5 p-4 rounded-xl border border-brand-accent/10">
                            <h4 className="text-[10px] uppercase font-bold tracking-widest text-brand-accent mb-1">Lesson</h4>
                            <p className="text-sm font-medium italic">"{cs.lesson}"</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* Tasks */}
              {currentChapter.tasks && currentChapter.tasks.length > 0 && (
                <div className="space-y-6 pt-8">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-display font-bold flex items-center gap-3">
                      <Target className="h-6 w-6 text-brand-accent" />
                      Tugas Praktis
                    </h2>
                    <Badge variant="secondary" className="bg-brand-primary/5 text-brand-primary/60">
                      {currentChapter.tasks.filter(t => completedTasks.includes(t.id)).length} / {currentChapter.tasks.length} Selesai
                    </Badge>
                  </div>
                  <div className="grid gap-3">
                    {currentChapter.tasks.map((task) => (
                      <div 
                        key={task.id}
                        onClick={() => toggleTask(task.id)}
                        className={cn(
                          "flex items-center gap-4 p-4 rounded-xl border transition-all cursor-pointer group",
                          completedTasks.includes(task.id)
                            ? "bg-green-50 border-green-200"
                            : "bg-white border-brand-primary/10 hover:border-brand-accent/40"
                        )}
                      >
                        <div className={cn(
                          "shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                          completedTasks.includes(task.id)
                            ? "bg-green-500 border-green-500 text-white"
                            : "border-brand-primary/20 group-hover:border-brand-accent"
                        )}>
                          {completedTasks.includes(task.id) && <CheckCircle2 className="h-4 w-4" />}
                        </div>
                        <div className="flex-1">
                          <p className={cn(
                            "text-sm font-medium transition-all",
                            completedTasks.includes(task.id) ? "text-green-700 line-through opacity-60" : "text-brand-primary"
                          )}>
                            {task.description}
                          </p>
                        </div>
                        {task.duration && (
                          <div className="flex items-center gap-1 text-[10px] font-bold text-brand-primary/30 uppercase tracking-tighter">
                            <Clock className="h-3 w-3" />
                            {task.duration}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between pt-12 border-t border-brand-primary/10">
                <Button
                  variant="outline"
                  onClick={prevChapter}
                  disabled={currentChapterIndex === 0}
                  className="gap-2 border-brand-primary/10 hover:bg-brand-primary/5"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Sebelumnya
                </Button>
                <div className="hidden sm:flex items-center gap-1">
                  {ebookData.chapters.map((_, idx) => (
                    <div 
                      key={idx} 
                      className={cn(
                        "h-1.5 rounded-full transition-all",
                        currentChapterIndex === idx ? "w-8 bg-brand-accent" : "w-1.5 bg-brand-primary/10"
                      )}
                    />
                  ))}
                </div>
                <Button
                  onClick={nextChapter}
                  disabled={currentChapterIndex === ebookData.chapters.length - 1}
                  className="gap-2 bg-brand-primary text-brand-paper hover:bg-brand-primary/90"
                >
                  {currentChapterIndex === ebookData.chapters.length - 1 ? "Selesai" : "Berikutnya"}
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Footer */}
      <footer className="mt-auto border-t border-brand-primary/10 py-12 bg-brand-primary text-brand-paper">
        <div className="container mx-auto px-4 text-center space-y-4">
          <p className="font-display font-bold text-lg tracking-tight uppercase">
            {ebookData.title}
          </p>
          <p className="text-sm text-brand-paper/60">
            &copy; 2026 {ebookData.author}. All rights reserved.
          </p>
          <div className="flex justify-center gap-6 pt-4">
            <a href="#" className="text-brand-paper/40 hover:text-brand-accent transition-colors">Instagram</a>
            <a href="#" className="text-brand-paper/40 hover:text-brand-accent transition-colors">TikTok</a>
            <a href="#" className="text-brand-paper/40 hover:text-brand-accent transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
