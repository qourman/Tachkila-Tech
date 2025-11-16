import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Star, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";

type ReviewRecord = {
  id: string;
  userId: string;
  name: string;
  city: string;
  rating: number;
  comment: string;
  createdAt: string;
};

const STORAGE_KEY = "tachkila-user-reviews";

const daysAgo = (days: number) => new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

const generateId = () => {
  const cryptoRef = typeof window !== "undefined" ? window.crypto : undefined;
  if (cryptoRef && "randomUUID" in cryptoRef) {
    return cryptoRef.randomUUID();
  }
  return `review-${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const DEFAULT_REVIEWS: ReviewRecord[] = [
  {
    id: "seed-1",
    userId: "seed",
    name: "فاطمة المنصوري",
    city: "العيون",
    rating: 5,
    comment: "لقد غيرت تشكيلة تك حياتي! أصبح بإمكاني الآن تصميم إبداعات رقمية جميلة من حرفي التقليدية.",
    createdAt: daysAgo(2),
  },
  {
    id: "seed-2",
    userId: "seed",
    name: "أمينة حسن",
    city: "الداخلة",
    rating: 5,
    comment: "أداة التحويل بالذكاء الاصطناعي مذهلة. تبدو تصاميمي الفخارية رائعة بصيغتها الرقمية!",
    createdAt: daysAgo(5),
  },
  {
    id: "seed-3",
    userId: "seed",
    name: "خديجة بناني",
    city: "السمارة",
    rating: 4,
    comment: "منصة ممتازة للتعلم. الدروس واضحة وسهلة المتابعة. أتمنى إضافة المزيد من الدورات المتقدمة.",
    createdAt: daysAgo(7),
  },
  {
    id: "seed-4",
    userId: "seed",
    name: "زهرة الإدريسي",
    city: "العيون",
    rating: 5,
    comment: "المجتمع داعم للغاية! تعلّمت الكثير من الحرفيين الآخرين.",
    createdAt: daysAgo(14),
  },
];

const formatRelativeDate = (isoDate: string) => {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;

  const diffMs = Date.now() - date.getTime();
  const diffMinutes = Math.max(0, Math.floor(diffMs / 60000));
  if (diffMinutes < 1) return "الآن";
  if (diffMinutes === 1) return "منذ دقيقة";
  if (diffMinutes < 60) return `منذ ${diffMinutes} دقائق`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours === 1) return "منذ ساعة";
  if (diffHours < 24) return `منذ ${diffHours} ساعات`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return "منذ يوم";
  if (diffDays < 7) return `منذ ${diffDays} أيام`;

  return date.toLocaleDateString("ar-MA", { dateStyle: "medium" });
};

const Reviews = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState("");
  const [userReviews, setUserReviews] = useState<ReviewRecord[]>([]);

  const requestAuth = useCallback(() => {
    toast.info("أنشئ حسابك أو سجّل الدخول قبل مشاركة تقييمك.");
    navigate("/auth");
  }, [navigate]);

  const loadStoredReviews = useCallback(() => {
    if (typeof window === "undefined") {
      return;
    }
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return;
      }
      const parsed: ReviewRecord[] = JSON.parse(raw);
      parsed.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setUserReviews(parsed);
    } catch (error) {
      console.error("Failed to load stored reviews", error);
    }
  }, []);

  useEffect(() => {
    loadStoredReviews();
  }, [loadStoredReviews]);

  const persistReviews = useCallback((reviews: ReviewRecord[]) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    } catch (error) {
      console.error("Failed to persist reviews", error);
    }
    setUserReviews(reviews);
  }, []);

  const combinedReviews = useMemo(() => [...userReviews, ...DEFAULT_REVIEWS], [userReviews]);
  const averageRating = useMemo(() => {
    if (combinedReviews.length === 0) return 0;
    const total = combinedReviews.reduce((acc, review) => acc + review.rating, 0);
    return total / combinedReviews.length;
  }, [combinedReviews]);

  const ensureAuthenticated = useCallback(() => {
    if (!isAuthenticated || !user) {
      requestAuth();
      return false;
    }
    return true;
  }, [isAuthenticated, requestAuth, user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ensureAuthenticated()) {
      return;
    }
    if (rating === 0) {
      toast.error("يرجى اختيار تقييم");
      return;
    }
    const trimmedComment = comment.trim();
    if (!trimmedComment) {
      toast.error("يرجى كتابة تعليق");
      return;
    }

    const newReview: ReviewRecord = {
      id: generateId(),
      userId: user.id,
      name: user.name,
      city: user.city,
      rating,
      comment: trimmedComment,
      createdAt: new Date().toISOString(),
    };

    const updatedReviews = [newReview, ...userReviews].slice(0, 50);
    persistReviews(updatedReviews);
    toast.success("شكرًا لملاحظاتك! 🙏");
    setRating(0);
    setHoveredRating(0);
    setComment("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 py-8">
      <div className="container mx-auto px-4 max-w-4xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            آراء المستخدمين
          </h1>
          <p className="text-lg text-muted-foreground">
            اطّلع على رأي أعضاء مجتمعنا حول تشكيلة تك
          </p>
        </div>

        {/* Average Rating Card */}
        <Card className="border-2 bg-gradient-to-br from-primary/5 to-accent/5">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <div className="text-center">
                <div className="text-5xl font-bold text-foreground mb-2">
                  {averageRating.toFixed(1)}
                </div>
                <div className="flex gap-1 justify-center mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-6 h-6 ${
                        star <= averageRating
                          ? "fill-accent text-accent"
                          : "text-muted-foreground"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-muted-foreground">استنادًا إلى {combinedReviews.length} تقييمات</p>
              </div>
              
              <div className="flex items-center gap-2 text-muted-foreground">
                <TrendingUp className="w-5 h-5 text-secondary" />
                <span>رضى المستخدمين بنسبة 98%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Leave a Review */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle>شارك رأيك</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  تقييمك
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => {
                        if (!ensureAuthenticated()) return;
                        setRating(star);
                      }}
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                      className="transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          star <= (hoveredRating || rating)
                            ? "fill-accent text-accent"
                            : "text-muted-foreground"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="comment" className="text-sm font-medium text-foreground">
                  ملاحظاتك
                </label>
                <Textarea
                  id="comment"
                  placeholder="شارك تجربتك مع تشكيلة تك..."
                  value={comment}
                  onFocus={() => {
                    if (!ensureAuthenticated()) {
                      setComment("");
                    }
                  }}
                  onChange={(e) => {
                    if (!isAuthenticated) return;
                    setComment(e.target.value);
                  }}
                  rows={4}
                  readOnly={!isAuthenticated}
                />
              </div>

              <Button type="submit" className="w-full" variant="hero">
                {isAuthenticated ? "إرسال التقييم" : "سجّل أولاً لإرسال تقييم"}
              </Button>
            </form>
            {!isAuthenticated && (
              <p className="text-sm text-muted-foreground text-center">
                تحتاج إلى حساب مسجّل قبل مشاركة رأيك. اضغط على الزر أعلاه للانتقال إلى صفحة التسجيل.
              </p>
            )}
          </CardContent>
        </Card>

        {/* Reviews List */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">أحدث التقييمات</h2>
          {combinedReviews.map((review) => (
            <Card key={review.id} className="border-2">
              <CardContent className="pt-6 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-foreground">{review.name}</p>
                    <p className="text-sm text-muted-foreground">{review.city}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= review.rating
                              ? "fill-accent text-accent"
                              : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {formatRelativeDate(review.createdAt)}
                    </span>
                  </div>
                </div>
                <p className="text-muted-foreground">{review.comment}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reviews;
