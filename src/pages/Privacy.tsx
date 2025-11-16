import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Lock, FileText, Users } from "lucide-react";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 py-8">
      <div className="container mx-auto px-4 max-w-4xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            الخصوصية والشروط
          </h1>
          <p className="text-lg text-muted-foreground">
            ثقتك وخصوصيتك تهمّنا
          </p>
        </div>

        {/* Quick Summary Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                الخصوصية أولاً
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                نحمي بياناتك الشخصية ولا نشاركها مطلقًا دون موافقتك الصريحة.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-secondary" />
                منصة آمنة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                يتم تخزين تصاميمك وإبداعاتك بأمان مع تشفير وفق المعايير العالمية.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-accent" />
                حقوق المحتوى
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                أنت تملك إبداعاتك. نحترم الملكية الفكرية والتراث التقليدي.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                احترام المجتمع
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                نعزز بيئة داعمة. لا نتسامح مع المضايقات أو الإساءة بأي شكل.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Privacy Policy */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-2xl">سياسة الخصوصية</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm max-w-none space-y-4 text-muted-foreground">
            <section>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                1. المعلومات التي نجمعها
              </h3>
              <p>
                نجمع المعلومات التي تقدمها عند إنشاء حساب (الاسم، البريد الإلكتروني، الموقع)، وعند استخدام المنصة 
                (التصاميم المنجزة، التقدم في التعلم، التفاعلات داخل المجتمع). يساعدنا ذلك على تقديم خدمات مخصصة 
                وتحسين تجربتك.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                2. كيفية استخدام بياناتك
              </h3>
              <p>
                نستخدم بياناتك لتقديم الدروس، ومعالجة تحويلات الذكاء الاصطناعي، وربطك بالمجتمع. نستعين بها لتحسين 
                خدماتنا، وإرسال التحديثات الملائمة، والحماية من سوء الاستخدام. لا نبيع معلوماتك الشخصية مطلقًا.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                3. حماية البيانات
              </h3>
              <p>
                نعتمد تدابير أمنية قوية تشمل التشفير، والخوادم الآمنة، والمراجعات الدورية للأمان. يقتصر الوصول إلى بياناتك 
                الشخصية على الموظفين المخولين فقط. نقوم بعمل نسخ احتياطية لتصاميمك بانتظام لمنع فقدانها.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                4. مشاركة البيانات والإفصاح عنها
              </h3>
              <p>
                لا نشارك معلوماتك إلا بموافقتك أو عندما يفرض القانون ذلك. عند نشر التصاميم في المجتمع، تختار بنفسك البيانات 
                التي ستظهر للعامة. يتم التدقيق بعناية في مزودي الخدمات الخارجيين (مثل أدوات الذكاء الاصطناعي) ويلتزمون 
                باتفاقيات سرية صارمة.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                5. حقوقك
              </h3>
              <p>
                يحق لك الوصول إلى بياناتك الشخصية أو تعديلها أو حذفها في أي وقت. يمكنك تصدير تصاميمك، وإيقاف 
                استلام الرسائل، وطلب حذف حسابك. تواصل مع فريق الدعم لأي استفسار متعلق بالخصوصية.
              </p>
            </section>
          </CardContent>
        </Card>

        {/* Terms of Use */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-2xl">شروط الاستخدام</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm max-w-none space-y-4 text-muted-foreground">
            <section>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                1. الاستخدام المقبول
              </h3>
              <p>
                صُممت تشكيلة تك لدعم الحرفيين وتعزيز التراث الثقافي. استخدم المنصة باحترام، وبشكل قانوني وأخلاقي. 
                تجنّب رفع محتوى مسيء، أو انتهاك حقوق الملكية الفكرية، أو ممارسة أي سلوك مسيء.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                2. الملكية الفكرية
              </h3>
              <p>
                تحتفظ بالملكية الكاملة لتصاميمك وإبداعاتك الأصلية. من خلال مشاركتها على منصتنا، تمنحنا تفويضًا لعرض محتواك 
                ومعالجته لتقديم خدماتنا. نحن نحترم المعرفة التقليدية والتراث الثقافي.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                3. إرشادات المجتمع
              </h3>
              <p>
                كن محترمًا وداعمًا للحرفيين الآخرين. قدّم ملاحظات بنّاءة، واحتفِ بالتنوع، وساهم في حفظ الهوية الثقافية الصحراوية. 
                قد تؤدي مخالفة معايير المجتمع إلى إزالة المحتوى أو تعليق الحساب.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                4. تغييرات الخدمة
              </h3>
              <p>
                قد نقوم بتحديث الميزات، أو إضافة أدوات جديدة، أو تعديل منصتنا لتحسين تجربتك. سنبلغك مسبقًا بأي تغييرات مهمة. 
                نسعى للمحافظة على توفر الخدمة لكن لا يمكننا ضمان الوصول دون انقطاع.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                5. الاتصال والدعم
              </h3>
              <p>
                لأي أسئلة حول الخصوصية أو الشروط، راسلنا عبر support@tachkilatech.ma. نحن هنا لمساعدتك وملتزمون بمعالجة 
                مخاوفك بسرعة. يتحدث فريقنا العربية والفرنسية والإنجليزية.
              </p>
            </section>
          </CardContent>
        </Card>

        {/* Last Updated */}
        <div className="text-center text-sm text-muted-foreground">
          آخر تحديث: نوفمبر 2024
        </div>
      </div>
    </div>
  );
};

export default Privacy;
