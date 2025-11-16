import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Home, BookOpen, Sparkles, Users, Star, Shield, LogIn, LogOut, CreditCard } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useSubscription } from "@/contexts/SubscriptionContext";

const Navigation = () => {
  const location = useLocation();
  const { isAuthenticated, user, logout, isLoading } = useAuth();
  const { isSubscriber } = useSubscription();
  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { path: "/", label: "الرئيسية", icon: Home },
    { path: "/learn", label: "تعلّم", icon: BookOpen },
    { path: "/create", label: "ابتكر", icon: Sparkles },
    { path: "/community", label: "المجتمع", icon: Users },
    { path: "/reviews", label: "التقييمات", icon: Star },
    { path: "/subscribe", label: "الإشتراك", icon: CreditCard },
    { path: "/privacy", label: "الخصوصية", icon: Shield },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-card">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-white font-bold text-xl">🌴</span>
              </div>
              <span className="font-bold text-xl text-foreground">Tachkila Tech</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link key={link.path} to={link.path}>
                  <Button
                    variant={isActive(link.path) ? "default" : "ghost"}
                    size="sm"
                    className="gap-2"
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </Button>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            {!isLoading && isAuthenticated && (
              <Link to="/dashboard">
                <Button variant="outline" size="sm">
                  لوحة التحكم
                </Button>
              </Link>
            )}
            {!isLoading && isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs font-medium">
                  {user?.name ?? "عضو"}
                </Badge>
                {isSubscriber && (
                  <Badge variant="outline" className="text-xs font-medium">
                    مشترك مميز
                  </Badge>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-2"
                  onClick={logout}
                >
                  <LogOut className="w-4 h-4" />
                  تسجيل الخروج
                </Button>
              </div>
            ) : null}
            {!isLoading && !isAuthenticated && (
              <Link to="/auth">
                <Button variant="default" size="sm" className="gap-2">
                  <LogIn className="w-4 h-4" />
                  تسجيل الدخول
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Mobile menu */}
          <div className="md:hidden flex overflow-x-auto pb-2 gap-1 scrollbar-hide">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link key={link.path} to={link.path}>
                <Button
                  variant={isActive(link.path) ? "default" : "ghost"}
                  size="sm"
                  className="gap-2 whitespace-nowrap"
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                </Button>
              </Link>
            );
          })}
        </div>

        {!isLoading && isAuthenticated ? (
          <div className="md:hidden flex items-center justify-between pb-3">
            <Badge variant="secondary" className="text-xs font-medium">
              مرحبًا، {user?.name?.split(" ")[0] ?? "صديق"}
            </Badge>
            {isSubscriber && (
              <Badge variant="outline" className="text-xs font-medium">
                مشترك مميز
              </Badge>
            )}
            <Button
              variant="ghost"
              size="sm"
              className="gap-2"
              onClick={logout}
            >
              <LogOut className="w-4 h-4" />
              تسجيل الخروج
            </Button>
          </div>
        ) : null}
        {!isLoading && !isAuthenticated && (
          <div className="md:hidden pb-3">
            <Link to="/auth">
              <Button variant="default" size="sm" className="w-full gap-2">
                <LogIn className="w-4 h-4" />
                تسجيل الدخول
              </Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
