import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, Sparkles, Download, Share2, Save } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";
import { generateImageWithDALLE3 } from "@/lib/openai";

type SharedArtwork = {
  id: number;
  image: string;
  title: string;
  author: string;
  city: string;
  likes: number;
  comments: number;
  tags: string[];
  createdAt: string;
};

const Create = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<{ url: string; title: string } | null>(null);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [shareLink, setShareLink] = useState<string>("");
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  const activeUserName = user?.name ?? "عضو مجهول";
  const activeUserCity = user?.city && user.city.trim() ? user.city : "مدينتك";

  const slugify = useMemo(
    () =>
      (title: string) =>
        title
          .trim()
          .toLowerCase()
          .replace(/[\s\u061C\u200E\u200F]+/g, "-")
          .replace(/[^a-z0-9\u0621-\u064A-]+/g, "-")
          .replace(/-+/g, "-")
          .replace(/^-|-$/g, ""),
    [],
  );

  useEffect(() => {
    if (!result) {
      setShareLink("");
      return;
    }

    const slug = slugify(result.title || "تصميم-جديد");
    const pseudoId = user?.id ?? "guest";
    setShareLink(`https://tachkila.tech/community/share/${pseudoId}/${slug}`);
  }, [result, slugify, user?.id]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setResult(null);
    }
  };

  const handleTransform = async () => {
    if (!selectedFile) {
      toast.error("يرجى رفع صورة أولاً");
      return;
    }

    setIsProcessing(true);
    setResult(null);

    try {
      toast.info("جاري تحليل الصورة وإنشاء التصميم الرقمي...");
      
      const result = await generateImageWithDALLE3(selectedFile);
      
      setResult({ url: result.url, title: result.title });
      toast.success("تم إنشاء التصميم الرقمي بنجاح! ✨");
    } catch (error) {
      const message = error instanceof Error 
        ? error.message.includes("API key")
          ? "يرجى تكوين مفتاح OpenAI API في ملف .env"
          : error.message
        : "حدث خطأ غير متوقع";
      toast.error(message);
    } finally {
      setIsProcessing(false);
    }
  };

  const deriveTags = (title: string): string[] => {
    const base = ["إبداع رقمي", "مجتمع Tachkila"];
    const words = title
      .split(/\s+/)
      .map((word) => word.trim())
      .filter(Boolean)
      .slice(0, 1);
    return [...base, ...(words.length ? words : ["تصميم"])] as string[];
  };

  const handleDownload = async () => {
    if (!result) {
      return;
    }

    try {
      const response = await fetch(result.url, { mode: "cors" });
      if (!response.ok) {
        throw new Error("FAILED_DOWNLOAD");
      }
      const blob = await response.blob();
      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = `${slugify(result.title || "tachkila-design") || "design"}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(downloadUrl);
      toast.success("تم تنزيل التصميم على جهازك 💾");
    } catch (error) {
      window.open(result.url, "_blank", "noopener,noreferrer");
      toast.info("فتحنا التصميم في نافذة جديدة. إذا لم يبدأ التنزيل تلقائيًا، احفظ الصورة يدويًا.");
    }
  };

  const handleShare = () => {
    if (!result) return;
    if (!shareLink) {
      toast.info("رابط المشاركة سيتم توليده بعد ظهور النتيجة.");
      return;
    }
    setIsShareOpen(true);
  };

  const handleCopyShareLink = async () => {
    if (!shareLink) return;
    try {
      await navigator.clipboard.writeText(shareLink);
      toast.success("تم نسخ رابط المشاركة 📋");
    } catch {
      toast.error("تعذر نسخ الرابط. حاول يدويًا.");
    }
  };

  const handleSaveToCommunity = () => {
    if (!result) return;
    if (!isAuthenticated || !user) {
      toast.error("يرجى تسجيل الدخول لحفظ تصميمك في المجتمع.");
      navigate("/auth");
      return;
    }

    const newArtwork: SharedArtwork = {
      id: Date.now(),
      image: result.url,
      title: result.title,
      author: activeUserName,
      city: activeUserCity,
      likes: 0,
      comments: 0,
      tags: deriveTags(result.title),
      createdAt: new Date().toISOString(),
    };

    try {
      const stored = localStorage.getItem("community-shared");
      const parsed: SharedArtwork[] = stored ? JSON.parse(stored) : [];
      const updated = [newArtwork, ...parsed].slice(0, 30);
      localStorage.setItem("community-shared", JSON.stringify(updated));
      toast.success("تم حفظ التصميم في معرض المجتمع! 🌟");
      navigate("/community", { state: { highlightId: newArtwork.id } });
    } catch (error) {
      console.error("Failed to save community artwork", error);
      toast.error("تعذر حفظ التصميم. حاول مرة أخرى لاحقًا.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 py-8">
      <div className="container mx-auto px-4 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            حوّل حرفك اليدوية
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            ارفع صور إبداعاتك اليدوية ودع الذكاء الاصطناعي يحوّلها إلى تصاميم رقمية مدهشة
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="w-5 h-5 text-primary" />
                ارفع صورة حرفتك
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div
                className="border-4 border-dashed border-border rounded-2xl p-8 text-center hover:border-primary transition-all cursor-pointer bg-muted/30"
                onClick={() => document.getElementById("file-upload")?.click()}
              >
                {preview ? (
                  <div className="space-y-4">
                    <img
                      src={preview}
                      alt="معاينة"
                      className="max-h-64 mx-auto rounded-lg shadow-lg"
                    />
                    <p className="text-sm text-muted-foreground">
                      {selectedFile?.name}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <Upload className="w-10 h-10 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        انقر للرفع أو اسحب وأفلت
                      </p>
                      <p className="text-sm text-muted-foreground">
                        صيغ PNG أو JPG حتى 10 ميغابايت
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <input
                id="file-upload"
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />

              <Button
                onClick={handleTransform}
                disabled={!selectedFile || isProcessing}
                className="w-full"
                variant="hero"
                size="lg"
              >
                {isProcessing ? (
                  <>جاري المعالجة...</>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    حوّل بالذكاء الاصطناعي
                  </>
                )}
              </Button>

            </CardContent>
          </Card>

          {/* Result Section */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent" />
                النتيجة الرقمية
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-border rounded-2xl p-8 min-h-80 flex items-center justify-center bg-muted/30">
                {result ? (
                  <div className="space-y-4 text-center">
                    <img
                      src={result.url}
                      alt={result.title}
                      className="max-h-64 mx-auto rounded-lg shadow-lg object-cover"
                    />
                    <p className="text-sm font-semibold text-foreground">
                      {result.title}
                    </p>
                  </div>
                ) : (
                  <div className="text-center space-y-2">
                    <Sparkles className="w-16 h-16 mx-auto text-muted-foreground" />
                    <p className="text-muted-foreground">
                      سيظهر تصميمك الرقمي هنا
                    </p>
                  </div>
                )}
              </div>

              {result && (
                <div className="grid grid-cols-3 gap-3">
                  <Button
                    variant="outline"
                    onClick={handleDownload}
                    className="gap-2"
                  >
                    <Download className="w-4 h-4" />
                    تحميل
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleShare}
                    className="gap-2"
                  >
                    <Share2 className="w-4 h-4" />
                    مشاركة
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleSaveToCommunity}
                    className="gap-2"
                  >
                    <Save className="w-4 h-4" />
                    حفظ
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Tips Section */}
        <Card className="border-2 bg-gradient-to-br from-primary/5 to-accent/5">
          <CardHeader>
            <CardTitle>نصائح لأفضل النتائج</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                استخدم إضاءة جيدة وتركيزًا واضحًا لصور الحرف
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                التقط التفاصيل الدقيقة للنقوش والقوام
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                جرّب زوايا مختلفة لإبراز العناصر المميزة
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                الخلفيات النظيفة تمنح أفضل نتائج للتحويل
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <Dialog open={isShareOpen} onOpenChange={setIsShareOpen}>
        <DialogContent className="sm:max-w-lg" dir="rtl">
          <DialogHeader className="space-y-2">
            <DialogTitle>مشاركة تصميمك</DialogTitle>
            <DialogDescription>
              انسخ الرابط التالي وشاركه مع مجتمعك ليروا تصميمك الرقمي الجديد.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <Input value={shareLink} readOnly dir="ltr" className="text-left font-mono text-xs" />
          </div>
          <DialogFooter className="flex gap-2 sm:justify-start">
            <Button onClick={handleCopyShareLink} type="button" className="gap-2">
              نسخ الرابط
            </Button>
            <Button onClick={() => setIsShareOpen(false)} variant="outline" type="button">
              إغلاق
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Create;
