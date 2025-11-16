import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Heart, MessageCircle, Share2, MapPin } from "lucide-react";
import { toast } from "sonner";

type Artwork = {
  id: number;
  image: string;
  title: string;
  author: string;
  city: string;
  likes: number;
  comments: number;
  tags: string[];
  createdAt: string;
  prompt?: string;
};

const Community = () => {
  const [sortBy, setSortBy] = useState("popular");
  const [userArtworks, setUserArtworks] = useState<Artwork[]>([]);
  const [highlightId, setHighlightId] = useState<number | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const highlightState = location.state as { highlightId?: number } | undefined;

  const artworks: Artwork[] = [
    {
      id: 1,
      image: "https://i.imgur.com/Gddl5NH.png",
      title: "نحت صحراوي يروي قصصًا.",
      author: "Haj Ali",
      city: "الداخلة",
      likes: 124,
      comments: 18,
      tags: ["أنماط", "تراثي", "رقمي"],
      createdAt: "2024-04-01T10:00:00.000Z",
    },
    {
      id: 2,
      image: "https://i.imgur.com/iNdmUfz.png",
      title: "مقعد خشبي بتصميم طبيعي.",
      author: "Haj Ali",
      city: "الداخلة",
      likes: 98,
      comments: 12,
      tags: ["فخار", "خزف", "تصميم"],
      createdAt: "2024-04-10T08:30:00.000Z",
    },
    {
      id: 3,
      image: "https://i.imgur.com/gpnpX1D.png",
      title: "تحفة خشبية تتألق بجمالها.",
      author: "Haj Ali",
      city: "الداخلة",
      likes: 156,
      comments: 24,
      tags: ["نسيج", "حياكة", "حرفة"],
      createdAt: "2024-05-05T09:15:00.000Z",
    },
    {
      id: 4,
      image: "https://i.imgur.com/UgWUgw0.jpeg",
      title: "حقيبة كروشيه تراثية بألوان عصرية",
      author: "بشرى الجابري",
      city: "سيدي إفني",
      likes: 87,
      comments: 9,
      tags: ["حلي", "هندسي", "حديث"],
      createdAt: "2024-06-12T12:25:00.000Z",
    },
    {
      id: 5,
      image: "https://i.imgur.com/qnY48um.jpeg",
      title: "أحذية صحراوية منسوجة ببراعة يدوية",
      author: "بشرى الجابري",
      city: "سيدي إفني",
      likes: 143,
      comments: 21,
      tags: ["جلد", "يدوي", "تراثي"],
      createdAt: "2024-07-02T11:05:00.000Z",
    },
    {
      id: 6,
      image: "https://i.imgur.com/dnDLIHZ.jpeg",
      title: " إبداع تقليدي لحياة عصرية ومشرقة",
      author: "بشرى الجابري",
      city: "سيدي إفني",
      likes: 201,
      comments: 32,
      tags: ["فسيفساء", "ألوان", "فن"],
      createdAt: "2024-08-18T14:40:00.000Z",
    },
  ];

  useEffect(() => {
    const stored = localStorage.getItem("community-shared");
    if (!stored) return;

    try {
      const parsed: Artwork[] = JSON.parse(stored);
      setUserArtworks(parsed);
    } catch {
      localStorage.removeItem("community-shared");
    }
  }, []);

  useEffect(() => {
    const sharedId = highlightState?.highlightId;
    if (!sharedId) return;

    setHighlightId(sharedId);
    toast.success("تم نشر تصميمك في المعرض! 🌟");
    navigate(location.pathname, { replace: true });
  }, [highlightState?.highlightId, location.pathname, navigate]);

  useEffect(() => {
    if (!highlightId) return;

    const timeout = window.setTimeout(() => setHighlightId(null), 4000);
    return () => window.clearTimeout(timeout);
  }, [highlightId]);

  const sortedArtworks = [...userArtworks, ...artworks].sort((a, b) => {
    if (sortBy === "popular") return b.likes - a.likes;

    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();
    if (!Number.isNaN(dateA) && !Number.isNaN(dateB)) {
      return dateB - dateA;
    }

    return b.id - a.id;
  });

  if (highlightId) {
    const highlightIndex = sortedArtworks.findIndex((artwork) => artwork.id === highlightId);
    if (highlightIndex > 0) {
      const [highlighted] = sortedArtworks.splice(highlightIndex, 1);
      sortedArtworks.unshift(highlighted);
    }
  }

  const handleLike = (id: number) => {
    toast.success("تم تسجيل الإعجاب! ❤️");
  };

  const handleComment = (id: number) => {
    toast.info("ميزة التعليقات ستتوفر قريبًا!");
  };

  const handleShare = (id: number) => {
    toast.success("تم نسخ رابط المشاركة! 🔗");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 py-8">
      <div className="container mx-auto px-4 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            معرض المجتمع
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            اكتشف تصاميم رقمية مبهرة من إبداع الحرفيين في جنوب المغرب
          </p>
        </div>

        {/* Filters */}
        <Card className="border-2">
          <CardContent className="pt-6">
            <Tabs value={sortBy} onValueChange={setSortBy}>
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
                <TabsTrigger value="popular">الأكثر شهرة</TabsTrigger>
                <TabsTrigger value="newest">الأحدث</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardContent>
        </Card>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedArtworks.map((artwork) => (
            <Card
              key={artwork.id}
              className={`group border-2 hover:border-primary transition-all duration-300 hover:shadow-warm overflow-hidden ${highlightId === artwork.id ? "ring-2 ring-offset-2 ring-primary" : ""}`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={artwork.image}
                  alt={artwork.title}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              
              <CardContent className="pt-4 space-y-4">
                <div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">
                    {artwork.title}
                  </h3>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{artwork.author}</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {artwork.city}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {artwork.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-2 text-muted-foreground hover:text-primary"
                    onClick={() => handleLike(artwork.id)}
                  >
                    <Heart className="w-4 h-4" />
                    {artwork.likes}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-2 text-muted-foreground hover:text-secondary"
                    onClick={() => handleComment(artwork.id)}
                  >
                    <MessageCircle className="w-4 h-4" />
                    {artwork.comments}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-2 text-muted-foreground hover:text-accent"
                    onClick={() => handleShare(artwork.id)}
                  >
                    <Share2 className="w-4 h-4" />
                    مشاركة
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Community;
