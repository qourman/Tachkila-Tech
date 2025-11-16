import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Sparkles, Users, Award, Bell, TrendingUp } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate("/auth", { replace: true });
    }
  }, [isAuthenticated, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-muted/30">
        <span className="text-muted-foreground">جارٍ التحميل...</span>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const userName = user?.name ?? "زائر";
  const firstName = userName.split(" ")[0] ?? userName;
  const userCity = user?.city ?? "مدينتك";
  const progress = 65;

  const stats = [
    { label: "دورات مكتملة", value: "8", icon: BookOpen, color: "text-primary" },
    { label: "تصاميم منجزة", value: "24", icon: Sparkles, color: "text-accent" },
    { label: "عدد الإعجابات", value: "156", icon: TrendingUp, color: "text-secondary" },
    { label: "الترتيب في المجتمع", value: "#12", icon: Award, color: "text-primary" },
  ];

  const notifications = [
    { text: "درس جديد في فيغما أصبح متاحًا!", time: "منذ ساعتين" },
    { text: "تصميمك \"أنماط الصحراء\" حصل على 12 إعجابًا جديدًا!", time: "منذ 5 ساعات" },
    { text: "فعالية المجتمع: تحدي التصميم يبدأ غدًا", time: "منذ يوم" },
  ];

  const quickActions = [
    { label: "واصل التعلم", path: "/learn", icon: BookOpen, variant: "default" as const },
    { label: "ابتكر تصميماً", path: "/create", icon: Sparkles, variant: "secondary" as const },
    { label: "زيارة المجتمع", path: "/community", icon: Users, variant: "outline" as const },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 py-8">
      <div className="container mx-auto px-4 space-y-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-8 text-white shadow-warm">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                أهلاً بعودتك، {firstName}! 👋
              </h1>
              <p className="text-white/90 text-lg">
                من {userCity} • مستوى متوسط
              </p>
            </div>
            <Badge className="bg-white text-primary hover:bg-white/90 px-4 py-2 text-lg">
              حرفي المستوى 5
            </Badge>
          </div>
        </div>

        {/* Progress Section */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              تقدمك في التعلم
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">نسبة الإنجاز الكلية</span>
                <span className="font-semibold text-foreground">{progress}%</span>
              </div>
              <Progress value={progress} className="h-3" />
              <p className="text-sm text-muted-foreground">
                تابع، فأنت تقوم بعمل رائع. أكمل ثلاث دورات أخرى للوصول إلى المستوى السادس.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="border-2 hover:border-primary transition-all">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10">
                      <Icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle>إجراءات سريعة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Link key={index} to={action.path}>
                    <Button
                      variant={action.variant}
                      className="w-full h-20 flex-col gap-2"
                    >
                      <Icon className="w-6 h-6" />
                      {action.label}
                    </Button>
                  </Link>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary" />
              الإشعارات الأخيرة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {notifications.map((notification, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                  <div className="flex-1">
                    <p className="text-foreground">{notification.text}</p>
                    <p className="text-sm text-muted-foreground">{notification.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
