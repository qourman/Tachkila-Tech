import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Sparkles, Users, Heart, ArrowLeft } from "lucide-react";
import heroImage from "@/assets/hero-artisan.jpeg";

const Home = () => {
  const features = [
    {
      icon: BookOpen,
      title: "تعلّم التصميم الرقمي",
      description: "استفد من دروس فيديو حول كانفا وفيغما وفوتوشوب وغيرها، من المستوى المبتدئ حتى المتقدم.",
      href: "/learn",
    },
    {
      icon: Sparkles,
      title: "حوّل حرفك بالذكاء الاصطناعي",
      description: "ارفع صور إبداعاتك اليدوية وحوّلها إلى تصاميم رقمية مدهشة.",
      href: "/create",
    },
    {
      icon: Users,
      title: "انضم إلى المجتمع",
      description: "تواصل مع الحرفيين في جنوب المغرب. شارك وتعاون وتطوروا معًا.",
      href: "/community",
    },
    {
      icon: Heart,
      title: "حافظ على التراث",
      description: "حافظ على التقاليد الفنية الصحراوية مع تبني الابتكار الرقمي الحديث.",
      href: "/subscribe",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-muted to-background">
        <div className="pointer-events-none absolute inset-0 opacity-5">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,140,66,0.2),transparent_50%)]" />
        </div>
        
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="bg-gradient-to-r from-primary to-accent text-white px-4 py-2 rounded-full text-sm font-semibold">
                  إبداع رقمي من الصحراء
                </span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
                تمكين الحرفيين عبر{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  المهارات الرقمية
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                حوّل الحرف الصحراوية التقليدية إلى روائع رقمية. تعلّم وابتكر واتصل بمجتمع الحرفيين في الأقاليم الجنوبية للمغرب.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button asChild variant="hero" size="lg" className="w-full sm:w-auto">
                  <Link to="/learn">
                    ابدأ التعلم
                    <ArrowLeft className="w-5 h-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                  <Link to="/community">
                    انضم إلى المجتمع
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl blur-2xl" />
              <img
                src={heroImage}
                alt="حرفي يعمل على حرفة تقليدية"
                className="relative rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">رسالتنا</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              تعمل تشكيلة تك على وصل التراث بالابتكار من خلال تمكين الحرفيين والشباب في جنوب المغرب من الحفاظ على الهوية الفنية الصحراوية، مع تعزيز الشمول الرقمي وريادة الأعمال. نؤمن بأن التكنولوجيا تعزز التقاليد ولا تستبدلها.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              ما الذي نقدمه
            </h2>
            <p className="text-muted-foreground text-lg">
              كل ما تحتاجه لتحويل الحرف التقليدية إلى نجاح رقمي
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index}>
                  {feature.href ? (
                    <Link to={feature.href} className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-2xl">
                      <Card className="border-2 transition-all duration-300 group-hover:border-primary group-hover:shadow-warm group-hover:-translate-y-1">
                        <CardContent className="pt-6 text-center space-y-4">
                          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-warm">
                            <Icon className="w-8 h-8 text-white" />
                          </div>
                          <h3 className="text-xl font-semibold text-foreground group-hover:text-primary">
                            {feature.title}
                          </h3>
                          <p className="text-muted-foreground">
                            {feature.description}
                          </p>
                        </CardContent>
                      </Card>
                    </Link>
                  ) : (
                    <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-warm hover:-translate-y-1">
                      <CardContent className="pt-6 text-center space-y-4">
                        <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-warm">
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold text-foreground">
                          {feature.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {feature.description}
                        </p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-accent text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            هل أنت مستعد لبدء رحلتك الرقمية؟
          </h2>
          <p className="text-xl mb-8 opacity-90">
            انضم إلى مئات الحرفيين الذين يحولون حرفهم بالفعل
          </p>
          <Link to="/auth">
            <Button
              variant="outline"
              size="lg"
              className="bg-white text-primary hover:bg-white/90 border-0"
            >
              سجّل الآن
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
