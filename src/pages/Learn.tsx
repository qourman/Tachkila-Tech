import { useState, useMemo, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Play, Clock, Award, Youtube, Lock, Sparkles, UserCheck } from "lucide-react";
import { useSubscription } from "@/contexts/SubscriptionContext";
import { useAuth } from "@/contexts/AuthContext";

type Level = "beginner" | "intermediate" | "advanced";

type Course = {
  title: string;
  duration: string;
  level: Level;
  tool: string;
  thumbnail: string;
  youtubeId: string;
  description: string;
  topics: string[];
  isFree: boolean;
};

const COURSE_DATA: Course[] = [
  // Existing Courses
  {
    title: "مقدمة إلى كانفا",
    duration: "3 دقيقة",
    level: "beginner",
    tool: "Canva",
    thumbnail: "https://i3.ytimg.com/vi/fqZrHQyeqPI/maxresdefault.jpg",
    youtubeId: "fqZrHQyeqPI", 
    description: "مقدمة إلى كانفا Canva | صمّم بدون خبرة وابدأ رحلتك في الإبداع البصري",
    topics: ["لوحة التحكم", "القوالب", "مشاركة المشاريع"],
    isFree: true,
  },
  {
    title: "تصميم الشعارات في كانفا",
    duration: "12 دقيقة",
    level: "intermediate",
    tool: "Canva",
    thumbnail: "https://i3.ytimg.com/vi/9DXCdq8Ojz0/maxresdefault.jpg",
    youtubeId: "9DXCdq8Ojz0",
    description: "كيفية تصميم لوجو احترافي على Canva ( مجانا ) | بدون أى خبرة فى التصميم | لوجو فى 5 دقائق",
    topics: ["دليل العلامة", "التدرجات", "تصدير الشعار"],
    isFree: true,
  },
  {
    title: "أساسيات فيغما للمبتدئين",
    duration: "25 دقيقة",
    level: "beginner",
    tool: "Figma",
    thumbnail: "https://i3.ytimg.com/vi/bTWhtAh-YlE/maxresdefault.jpg",
    youtubeId: "bTWhtAh-YlE",
    description: "شرح فيجما Figma في 25 دقيقة | تعلم تصميم واجهات المستخدم [Figma Crash Course 2023].",
    topics: ["الإطارات", "المكوّنات", "المشاركة"],
    isFree: true,
  },
  {
    title: "مكوّنات متقدمة في فيغما",
    duration: "6 دقيقة",
    level: "advanced",
    tool: "Figma",
    thumbnail: "https://i3.ytimg.com/vi/UUyPNz2yR_U/maxresdefault.jpg",
    youtubeId: "UUyPNz2yR_U",
    description: 'كورس فيجما بالعربي 19 | شرح المكونات بداخل فيجما "Components".',
    topics: ["المتغيرات", "تصميم مستجيب", "نظام التصميم"],
    isFree: false,
  },
  {
    title: "فوتوشوب للحرفيين",
    duration: "9 دقيقة",
    level: "intermediate",
    tool: "Photoshop",
    thumbnail: "https://i3.ytimg.com/vi/Heo6rKiHf2E/maxresdefault.jpg",
    youtubeId: "Heo6rKiHf2E",
    description: "كورس فوتوشوب: أدوات الكتابة والأشكال الأساسية Type & Basic Shapes.",
    topics: ["تنظيف الصور", "أقنعة الطبقات", "تحضير المتجر"],
    isFree: false,
  },
  {
    title: "تصميم الأنماط الرقمية",
    duration: "12 دقيقة",
    level: "advanced",
    tool: "Photoshop",
    thumbnail: "https://i3.ytimg.com/vi/Zn0Vgx7I5TY/hqdefault.jpg",
    youtubeId: "Zn0Vgx7I5TY",
    description: "تصميم طباعة المنسوجات (Seamless Pattern) | شرح أداة Pattern Preview.",
    topics: ["التكرار", "لوحة الألوان", "حفظ النمط"],
    isFree: false,
  },

  // New Courses (10 suggested courses)
  {
    title: "تصميم الفخار ثلاثي الأبعاد",
    duration: "17 دقيقة",
    level: "advanced",
    tool: "Blender",
    thumbnail: "https://img.youtube.com/vi/3jW1rtDGd9s/maxresdefault.jpg",
    youtubeId: "3jW1rtDGd9s", // Placeholder ID
    description: "تعلّم نمذجة وتفصيل وزخرفة القطع الفخارية الصحراوية التقليدية باستخدام برنامج Blender، وتحويلها إلى أصول رقمية جاهزة للطباعة أو الميتافيرس.",
    topics: ["النمذجة المجسمة", "الإضاءة", "الزخرفة الرقمية"],
    isFree: false,
  },
  {
    title: "صناعة NFT من الحلي الفضية",
    duration: "22 دقيقة",
    level: "advanced",
    tool: "Adobe Illustrator",
    thumbnail: "https://img.youtube.com/vi/M7ZR9fhR6c8/maxresdefault.jpg",
    youtubeId: "M7ZR9fhR6c8", 
    description: "دليل خطوة بخطوة لتحويل صور الحلي الفضية التراثية إلى مجموعات NFT رقمية فريدة ومتحركة، وكيفية عرضها للبيع على المنصات العالمية.",
    topics: ["رسوم متحركة بسيطة", "منصات NFT", "سلاسل الكتل"],
    isFree: false,
  },
  {
    title: "تسويق الحرف على انستغرام",
    duration: "10 دقيقة",
    level: "intermediate",
    tool: "Canva/Mobile",
    thumbnail: "https://img.youtube.com/vi/r405oWG3kBY/maxresdefault.jpg",
    youtubeId: "r405oWG3kBY",
    description: "أسرار إنشاء محتوى مرئي جذاب ومقنع للحرف اليدوية على انستغرام وتيك توك، مع التركيز على القصص والبكرات القصيرة (Reels).",
    topics: ["أفضل مقاسات", "أسرار الإضاءة", "القصص التفاعلية"],
    isFree: false,
  },
  {
    title: "تقنيات تعديل صور السجاد",
    duration: "19 دقيقة",
    level: "intermediate",
    tool: "Photoshop",
    thumbnail: "https://img.youtube.com/vi/8uCDnwQooG4/maxresdefault.jpg",
    youtubeId: "8uCDnwQooG4",
    description: "تقنيات متخصصة لتنظيف واستعادة ألوان وجودة صور السجاد التقليدي المعقدة، وجعلها جاهزة للعرض في المتاجر الإلكترونية بدقة عالية.",
    topics: ["استعادة اللون", "إزالة التشويش", "تصحيح المنظور"],
    isFree: true,
  },
  {
    title: "مبادئ الرسم بالـ Pen Tool",
    duration: "10 دقيقة",
    level: "beginner",
    tool: "Adobe Illustrator",
    thumbnail: "https://img.youtube.com/vi/q_zWHJTb6jQ/maxresdefault.jpg",
    youtubeId: "q_zWHJTb6jQ",
    description: "إتقان أداة القلم (Pen Tool) في الاليستريتور لرسم الخطوط والزخارف المغربية الهندسية بدقة متناهية، كخطوة أولى نحو التصميم المتجهي (Vector).",
    topics: ["أدوات القلم", "المنحنيات البيزير", "تحرير النقاط"],
    isFree: true,
  },
  {
    title: "إنشاء متجر Etsy للحرف",
    duration: "17 دقيقة",
    level: "intermediate",
    tool: "Etsy",
    thumbnail: "https://img.youtube.com/vi/zmy_WhexpFA/maxresdefault.jpg",
    youtubeId: "zmy_WhexpFA",
    description: "خطوات إطلاق متجرك الخاص على منصة Etsy، من التصوير الفوتوغرافي للمنتجات إلى كتابة الأوصاف التسويقية المؤثرة.",
    topics: ["إنشاء القوائم", "التصوير بالهاتف", "سياسات المتجر"],
    isFree: false,
  },
  {
    title: "فن الخط العربي والديجيتال",
    duration: "6 دقيقة",
    level: "beginner",
    tool: "Procreate/iPad",
    thumbnail: "https://img.youtube.com/vi/FlCBs4D4bg4/maxresdefault.jpg",
    youtubeId: "FlCBs4D4bg4",
    description: "مقدمة لرقمنة الخط العربي التقليدي أو حروف تيفيناغ باستخدام الأجهزة اللوحية، وكيفية تحويله إلى شكل متجه قابل للتطبيق في التصاميم الحديثة.",
    topics: ["أساسيات Procreate", "فرش الخط", "التصدير"],
    isFree: false,
  },
  {
    title: "تطبيق الأنماط على المنتجات",
    duration: "4 دقيقة",
    level: "intermediate",
    tool: "Photoshop",
    thumbnail: "https://img.youtube.com/vi/xdtU-DISM-o/maxresdefault.jpg",
    youtubeId: "xdtU-DISM-o",
    description: "تعلّم كيفية دمج الأنماط الهندسية (Patterns) المستوحاة من التراث الصحراوي على نماذج المنتجات (Mockups) مثل الأكواب والملابس.",
    topics: ["طبقات القناع", "أدوات التشويه", "تأثيرات الظل"],
    isFree: true,
  },
  {
    title: "إدارة الحقوق الرقمية للمحتوى",
    duration: "51 دقيقة",
    level: "beginner",
    tool: "Digital Rights",
    thumbnail: "https://img.youtube.com/vi/N92TbHP5gEg/maxresdefault.jpg",
    youtubeId: "N92TbHP5gEg",
    description: "فهم حقوق الملكية الفكرية لحرفك وإبداعاتك عند تحويلها رقمياً، وكيفية حماية أصولك من السرقة والاستخدام غير المصرح به عبر الإنترنت.",
    topics: ["العلامات المائية", "ترخيص الاستخدام", "قوانين الملكية"],
    isFree: false,
  },
  {
    title: "إضاءة وتكوين صور المنتجات",
    duration: "12 دقيقة",
    level: "beginner",
    tool: "Mobile/Lightroom",
    thumbnail: "https://img.youtube.com/vi/kH4w0w6JCY0/maxresdefault.jpg",
    youtubeId: "kH4w0w6JCY0",
    description: "أفضل الطرق لتصوير حرفك يدوية باستخدام الهاتف فقط، معالجة الإضاءة، وتكوين الصورة لإبراز جودة المنتج قبل عملية الرقمنة.",
    topics: ["الإضاءة الطبيعية", "التكوين الثلاثي", "التحرير بـ Lightroom"],
    isFree: true,
  },
];

const Learn = () => {
  const [selectedLevel, setSelectedLevel] = useState<"all" | Level>("all");
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const { isSubscriber } = useSubscription();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();

  const courses = useMemo(() => COURSE_DATA, []);

  const filteredCourses = useMemo(() => {
    return selectedLevel === "all"
      ? courses
      : courses.filter(course => course.level === selectedLevel);
  }, [selectedLevel, courses]);

  const getLevelColor = useCallback((level: Level) => {
    switch (level) {
      case "beginner": return "bg-secondary text-secondary-foreground";
      case "intermediate": return "bg-accent text-accent-foreground";
      case "advanced": return "bg-primary text-primary-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  }, []);

  const getLevelLabel = useCallback((level: Level) => {
    switch (level) {
      case "beginner": return "مبتدئ";
      case "intermediate": return "متوسط";
      case "advanced": return "متقدم";
      default: return "";
    }
  }, []);

  const openCourse = useCallback((course: Course) => {
    if (authLoading) {
      return;
    }
    const isLocked = !course.isFree && !isSubscriber;

    if (isLocked) {
      if (!isAuthenticated) {
        navigate("/auth");
        return;
      }
      navigate("/subscribe");
      return;
    }

    setActiveCourse(course);
  }, [authLoading, isSubscriber, isAuthenticated, navigate]);

  const handleKeyOpen = useCallback((event: React.KeyboardEvent<HTMLDivElement>, course: Course) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openCourse(course);
    }
  }, [openCourse]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 py-8" dir="rtl">
      <div className="container mx-auto px-4 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            تعلّم التصميم الرقمي
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            أتقن الأدوات التي يستخدمها المصممون المحترفون. ابدأ من الأساسيات أو طوّر مهاراتك إلى مستويات متقدمة.
          </p>
        </div>

        {/* Filters */}
        <Card className="border-2">
          <CardContent className="pt-6">
            <Tabs value={selectedLevel} onValueChange={(value) => setSelectedLevel(value as "all" | Level)}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all">جميع المستويات</TabsTrigger>
                <TabsTrigger value="beginner">مبتدئ</TabsTrigger>
                <TabsTrigger value="intermediate">متوسط</TabsTrigger>
                <TabsTrigger value="advanced">متقدم</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardContent>
        </Card>

        {/* Course Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, index) => {
            const isLocked = !course.isFree && !isSubscriber;
            const levelColor = getLevelColor(course.level);
            const levelLabel = getLevelLabel(course.level);

            return (
              <Card
                key={index}
                className={`group border-2 transition-all duration-300 hover:shadow-warm overflow-hidden ${
                  isLocked ? "hover:border-muted cursor-pointer" : "hover:border-primary cursor-pointer"
                }`}
                role="button"
                tabIndex={0}
                onClick={() => openCourse(course)}
                onKeyDown={(event) => handleKeyOpen(event, course)}
                aria-disabled={isLocked}
                aria-label={`فتح دورة: ${course.title}${isLocked ? ' (محتوى حصري)' : ''}`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className={`w-full h-48 object-cover transition-transform duration-300 ${
                      isLocked ? "opacity-80" : "group-hover:scale-110"
                    }`}
                  />
                  {isLocked ? (
                    <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center gap-3 text-center text-white px-4">
                      <Lock className="w-7 h-7" />
                      <p className="text-lg font-semibold">محتوى حصري للمشتركين</p>
                      <p className="text-sm text-white/80">اشترك لفتح هذا الدرس وكل المحتوى المتقدم.</p>
                      <Link
                        to={isAuthenticated ? "/subscribe" : "/auth"}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Button variant="secondary" className="gap-2">
                          <Sparkles className="w-4 h-4" />
                          {isAuthenticated ? "اشترك لفتح المحتوى" : "سجّل الدخول للمشاهدة"}
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="secondary" className="gap-2">
                        <Play className="w-4 h-4" />
                        شاهد الآن
                      </Button>
                    </div>
                  )}
                  <Badge className={`absolute top-3 right-3 ${levelColor}`}>
                    {levelLabel}
                  </Badge>
                  <Badge
                    variant={course.isFree ? "secondary" : "destructive"}
                    className="absolute top-3 left-3 text-[11px] font-semibold"
                  >
                    {course.isFree ? "مجاني" : "حصري"}
                  </Badge>
                </div>

                <CardContent className="pt-4 space-y-3">
                  <h3
                    className={`font-semibold text-lg text-foreground transition-colors ${
                      isLocked ? "group-hover:text-foreground" : "group-hover:text-primary"
                    }`}
                  >
                    {course.title}
                  </h3>

                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {course.duration}
                    </span>
                    <Badge variant="outline" className="gap-1">
                      <Award className="w-3 h-3" />
                      {course.tool}
                    </Badge>
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-2">{course.description}</p>
                  
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
                    {course.topics.slice(0, 3).map((topic) => (
                      <Badge key={topic} variant="secondary" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              لم يتم العثور على دورات لهذا المستوى. جرّب اختيار مستوى آخر.
            </p>
          </div>
        )}
      </div>

      <Dialog open={Boolean(activeCourse)} onOpenChange={(open) => !open && setActiveCourse(null)}>
        <DialogContent
          dir="rtl"
          className="max-w-5xl overflow-hidden bg-background p-0 md:rounded-3xl"
        >
          {activeCourse && (
            <div className="grid md:grid-cols-[minmax(0,2.2fr)_minmax(0,1.3fr)]">
              {/* Video Player */}
              <div className="relative aspect-video bg-black">
                <iframe
                  title={activeCourse.title}
                  src={`https://www.youtube.com/embed/${activeCourse.youtubeId}?rel=0&modestbranding=1&autoplay=1`}
                  className="absolute inset-0 h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              {/* Course Info */}
              <div className="space-y-6 bg-muted/60 p-6 text-right md:rounded-s-3xl">
                <DialogHeader className="space-y-3 text-right">
                  <DialogTitle className="flex items-center justify-end gap-3 text-xl font-semibold text-foreground">
                    {activeCourse.title}
                    <Youtube className="w-5 h-5 text-red-500" />
                  </DialogTitle>
                  <DialogDescription className="leading-relaxed text-muted-foreground">
                    {activeCourse.description}
                  </DialogDescription>
                </DialogHeader>

                <div className="flex flex-wrap justify-end gap-2 text-xs border-y border-border py-3">
                  <Badge variant="outline" className={`${getLevelColor(activeCourse.level)} border-none px-3 py-1`}>
                    {getLevelLabel(activeCourse.level)}
                  </Badge>
                  <Badge variant="outline" className="gap-1 px-3 py-1">
                    <Award className="w-3 h-3" />
                    {activeCourse.tool}
                  </Badge>
                  <Badge variant="secondary" className="gap-1 px-3 py-1">
                    <Clock className="w-3 h-3" />
                    {activeCourse.duration}
                  </Badge>
                </div>
                
                {activeCourse.topics.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-foreground">المحاور الرئيسية:</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {activeCourse.topics.map(topic => (
                        <li key={topic} className="relative pe-4">
                          <span className="absolute end-0 top-2 block h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                <div className="pt-4 border-t border-border">
                    {isSubscriber && !activeCourse.isFree && (
                        <Badge className="bg-primary text-primary-foreground gap-2">
                           <UserCheck className="w-4 h-4" />
                           أنت مشترك! تم فتح المحتوى الحصري بنجاح.
                        </Badge>
                    )}
                </div>

              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Learn;