import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/components/ui/use-toast";
import { useSubscription } from "@/contexts/SubscriptionContext";
import { useAuth, type SubscriptionPlan } from "@/contexts/AuthContext";
import { CheckCircle2, CreditCard, Sparkles, Wallet } from "lucide-react";

const perks = [
  "وصول كامل إلى جميع الدروس الحصرية",
  "جلسة أسئلة وأجوبة مع خبراء Tachkila Tech عبر منصة الديسكورد",
  "دعوة إلى فعاليات مباشرة وورش عمل خاصة بالأعضاء",
];

type PlanOption = {
  id: SubscriptionPlan;
  title: string;
  price: string;
  frequency: string;
  description: string;
  savings?: string;
  highlight?: boolean;
};

const planOptions: PlanOption[] = [
  {
    id: "monthly",
    title: "الخطة الشهرية",
    price: "20 درهم",
    frequency: "كل شهر",
    description: "دفع مرن يمنحك الوصول إلى كل الدروس الحصرية مع إمكانية الإلغاء في أي وقت.",
  },
  {
    id: "yearly",
    title: "الخطة السنوية",
    price: "150 درهم",
    frequency: "كل سنة",
    description: "أفضل قيمة مع توفير 90 درهم مقارنة بالدفع الشهري، بالإضافة إلى محتوى إضافي عند صدوره.",
    savings: "وفر 90 درهم",
    highlight: true,
  },
];

const Subscribe = () => {
  const navigate = useNavigate();
  const { isSubscriber, subscribe, plan: activePlan } = useSubscription();
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan>(activePlan ?? "monthly");

  useEffect(() => {
    if (activePlan) {
      setSelectedPlan(activePlan);
    }
  }, [activePlan]);

  const getPlanTitle = (planType: SubscriptionPlan) =>
    planOptions.find((option) => option.id === planType)?.title ?? "الاشتراك";

  const handleSubscribe = (method: "card" | "paypal", planType: SubscriptionPlan) => {
    if (isSubscriber && activePlan === planType) {
      toast({
        title: "أنت مشترك بالفعل",
        description: `${getPlanTitle(planType)} مفعّلة حاليًا على حسابك.`,
      });
      return;
    }
    if (!isAuthenticated) {
      toast({
        title: "سجّل دخولك أولا",
        description: "نحتاج إلى ربط الاشتراك بحسابك. انتقل إلى صفحة التسجيل أو تسجيل الدخول لإتمام العملية.",
      });
      navigate("/auth");
      return;
    }

    try {
      subscribe(planType);
      setSelectedPlan(planType);
      const methodLabel = method === "card" ? "البطاقة" : "PayPal";
      const planTitle = getPlanTitle(planType);
      toast({
        title: isSubscriber ? "تم تحديث اشتراكك" : "أهلاً بالمشترك الجديد!",
        description: `${isSubscriber ? "تم تحديث اشتراكك إلى" : "تم تفعيل اشتراكك على"} ${planTitle} عبر ${methodLabel}. استمتع بجميع المزايا الحصرية.`,
      });
    } catch (error) {
      const message = error instanceof Error && error.message === "AUTH_REQUIRED"
        ? "يرجى تسجيل الدخول لإتمام الاشتراك"
        : "تعذر إكمال الاشتراك. حاول مرة أخرى.";
      toast({ title: "حدث خطأ", description: message });
      if (error instanceof Error && error.message === "AUTH_REQUIRED") {
        navigate("/auth");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/40 py-16">
      <div className="container mx-auto px-4 max-w-3xl space-y-10">
        <div className="text-center space-y-4">
          <Badge variant="outline" className="inline-flex px-4 py-1 text-sm">
            باقات تبدأ من 20 درهم شهريًا أو 150 درهم سنويًا
          </Badge>
          <h1 className="text-4xl font-bold text-foreground">اشترك في Tachkila Tech+</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            اختر الخطة التي تناسبك ثم حدد طريقة الدفع المفضلة لديك للانضمام إلى المجتمع الحصري للمبدعين.
          </p>
        </div>

        {isSubscriber && (
          <Alert className="border-primary/40 bg-primary/5 text-right">
            <Sparkles className="w-5 h-5" />
            <AlertTitle>أنت مشترك بالفعل</AlertTitle>
            <AlertDescription>
              استمتع بجميع المزايا الحصرية وتوجّه إلى صفحة <Link to="/learn" className="underline font-medium">الدروس</Link> لبدء التعلم الآن.
              {activePlan ? ` خطة الاشتراك الحالية: ${getPlanTitle(activePlan)}.` : ""}
            </AlertDescription>
          </Alert>
        )}

        <Card className="border-2 shadow-lg">
          <CardContent className="space-y-10 py-10">
            <div className="grid gap-4 md:grid-cols-2">
              {planOptions.map((option) => {
                const isSelected = selectedPlan === option.id;
                const isActivePlan = activePlan === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedPlan(option.id)}
                    className={`text-right rounded-2xl border-2 p-6 transition-all ${
                      option.highlight
                        ? "bg-primary/5 border-primary/70"
                        : "bg-card border-border hover:border-primary/50"
                    } ${isSelected ? "ring-2 ring-primary" : ""}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="text-lg font-semibold text-foreground">{option.title}</p>
                        <p className="text-sm text-muted-foreground">{option.frequency}</p>
                      </div>
                      <div className="text-end">
                        <p className="text-2xl font-bold text-foreground">{option.price}</p>
                        {option.savings && (
                          <span className="text-xs font-medium text-primary">{option.savings}</span>
                        )}
                      </div>
                    </div>
                    <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                      {option.description}
                    </p>
                    {isActivePlan && (
                      <Badge variant="secondary" className="mt-4 inline-flex">
                        خطتك الحالية
                      </Badge>
                    )}
                    {isSelected && !isActivePlan && (
                      <Badge variant="outline" className="mt-4 inline-flex">
                        تم اختيارها
                      </Badge>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="space-y-4 text-right">
              {perks.map((perk) => (
                <div key={perk} className="flex items-center justify-end gap-3 text-foreground">
                  <span className="text-base font-medium">{perk}</span>
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                </div>
              ))}
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <Button
                size="lg"
                className="gap-2"
                onClick={() => handleSubscribe("card", selectedPlan)}
                disabled={isSubscriber && activePlan === selectedPlan}
              >
                <CreditCard className="w-5 h-5" />
                اشتراك عبر البطاقة الوهمية
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2"
                onClick={() => handleSubscribe("paypal", selectedPlan)}
                disabled={isSubscriber && activePlan === selectedPlan}
              >
                <Wallet className="w-5 h-5" />
                اشتراك عبر PayPal
              </Button>
            </div>


            <div className="flex justify-end">
              <Link to="/learn" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
                الاطلاع على الدروس المتاحة
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Subscribe;
