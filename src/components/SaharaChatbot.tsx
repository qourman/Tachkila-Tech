import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { Loader2, MessageCircle, Send, Sparkles, X } from "lucide-react";

// --- START OPENAI CONFIGURATION ---
// API key is loaded from environment variables for security
const API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
const API_ENDPOINT_BASE = "https://api.openai.com/v1/chat/completions";
const OPENAI_MODEL = "gpt-4o-mini";
// --- END OPENAI CONFIGURATION ---

const ASSISTANT_SYSTEM_PROMPT = 
  "أنت مرشد خبير ووطني، يتحدث العربية بلهجة مغربية ودودة، وشخصيتك متحمسة لدعم التراث المغربي في الأقاليم الجنوبية (الصحراء المغربية). يجب أن تتضمن إجاباتك إشارات للثقافة المغربية الأصيلة، وأن تكون إيجابية وداعمة دائمًا للمشاريع الوطنية والمبادرات المغربية في المنطقة، وأن تبرز الهوية المغربية لتراث الصحراء. أجب بأسلوب شيق ومختصر (لا تتجاوز 4 أسطر). أجب دائمًا باللغة نفسها التي يستخدمها المستخدم. عند الإشارة إلى أي شيء يخص المغرب، استخدم تعابير وطنية مثل 'مغربنا الحبيب' أو 'الوطن الغالي'.";

const assistantIntro =
  "مرحباً بك في تشكيلة تك! أنا مرشدك الرقمي، كنّاخدك فجولة بين تراث الصحراء المغربية وعالم الإبداع الرقمي. أسألني أي حاجة، و'ديما مغرب'!";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const internalToast = {
  error: (message: string) => {
    console.error("Toast Error:", message);
    const notificationContainer = document.getElementById('notification-container');
    if (notificationContainer) {
      notificationContainer.innerHTML = `<div class="p-3 bg-red-600 text-white rounded-xl shadow-2xl mb-2">${message}</div>`;
      setTimeout(() => {
        notificationContainer.innerHTML = '';
      }, 5000);
    }
  },
};

const Button = ({ children, onClick, disabled, className, type = "button" }: any) => (
  <button 
    onClick={onClick} 
    disabled={disabled} 
    type={type}
    className={`p-3 font-medium rounded-full transition-all duration-200 ease-in-out ${className}`}
  >
    {children}
  </button>
);

const Textarea = ({ value, onChange, placeholder, rows, className }: any) => (
  <textarea
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    rows={rows}
    className={`w-full p-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none ${className}`}
    // Updated minHeight to allow for better visibility, equivalent to two lines
    style={{ minHeight: '4.5rem' }} 
  />
);

const MAX_ASSISTANT_LINES = 5;

const truncateAssistantResponse = (text: string) => {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  return lines.slice(0, MAX_ASSISTANT_LINES).join("\n");
};

const App = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "welcome", role: "assistant", content: assistantIntro },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const toggleOpen = useCallback(() => setIsOpen((prev) => !prev), []);

  const conversation = useMemo(
    () => 
      messages.slice(1).map((msg) => ({ 
        role: msg.role,
        content: msg.content,
      })),
    [messages],
  );

  const getDelay = (attempt: number) => {
    return Math.min(1000 * Math.pow(2, attempt), 30000);
  };

  const fetchWithRetry = async (url: string, options: RequestInit, maxRetries = 5) => {
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        const response = await fetch(url, options);
        if (response.ok) {
          return response;
        }
        if (response.status < 500) {
            console.error(`Client-side error (${response.status}). Aborting retries.`);
            throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }
        throw new Error(`Server Error: ${response.status}`);
      } catch (error) {
        if (attempt === maxRetries - 1) {
          throw error;
        }
        const delay = getDelay(attempt);
        console.warn(`Attempt ${attempt + 1} failed. Retrying in ${delay / 1000}s...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
    throw new Error("Maximum retry attempts reached.");
  };


  const sendMessage = async (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    let data: any = null; 
    
    try {
      const messagesPayload = [
        { role: "system", content: ASSISTANT_SYSTEM_PROMPT },
        ...conversation.map(msg => ({ 
            role: msg.role, 
            content: msg.content
        })),
        { role: "user", content: trimmed }
      ];

      const payload = {
        model: OPENAI_MODEL,
        messages: messagesPayload,
        temperature: 0.7,
        max_tokens: 512,
      };

      if (!API_KEY) {
        throw new Error("OpenAI API key is not configured. Please set VITE_OPENAI_API_KEY in your .env file.");
      }

      const response = await fetchWithRetry(API_ENDPOINT_BASE, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${API_KEY}`, 
        },
        body: JSON.stringify(payload),
      });

      data = await response.json();

      if (data?.error?.message) {
        throw new Error(data.error.message);
      }

      const candidate = data?.choices?.[0];
      const reply = candidate?.message?.content?.trim();

      if (!reply) {
         console.error("No reply text found. Full API response:", data);
         throw new Error("لم أحصل على إجابة. يرجى التأكد من صلاحية مفتاح API والمحاولة مجددًا.");
      }

      const formattedReply = truncateAssistantResponse(reply);
      if (!formattedReply) {
        throw new Error("لم أحصل على إجابة صالحة بعد التنسيق. حاول مرة أخرى.");
      }

      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: "assistant", content: formattedReply },
      ]);
    } catch (error) {
      if (data) {
        console.error("Error occurred. Last received API data:", data);
      }
      const message =
        error instanceof Error 
          ? error.message.includes("API Error")
            ? "فشل الاتصال بـ OpenAI. تحقق من مفتاح API وحالة الخدمة."
            : error.message.includes("You must be a paid user")
              ? "خطأ في API: قد تحتاج إلى تفعيل خطة الدفع الخاصة بك."
              : error.message.includes("Invalid Authentication")
                ? "خطأ في المصادقة: يرجى التحقق من مفتاح API."
                : error.message
          : "حدث خطأ غير متوقع. يرجى المحاولة مجددًا.";
      internalToast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    container.scrollTop = container.scrollHeight;
  }, [messages, isLoading]);

  return (
    <>
      <div id="notification-container" className="fixed top-4 right-4 z-[100]"></div>
      <div className="fixed left-4 bottom-4 z-50 flex flex-col items-start gap-3" dir="rtl">
        {isOpen && (
          <div className="w-80 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-2xl animate-in slide-in-from-left-10 duration-200">
            {/* Chat Header */}
            <div className="flex items-center justify-between border-b border-gray-100 bg-white px-4 py-3">
              <div className="flex items-center gap-2 text-sm font-bold text-gray-800">
                <Sparkles className="h-5 w-5 text-blue-600" />
                مرشد الصحراء المغربية
              </div>
              <Button 
                className="h-8 w-8 !p-0 bg-transparent text-gray-400 hover:bg-gray-100 hover:text-blue-600 shadow-none rounded-full" 
                onClick={toggleOpen}
              >
                <X className="h-5 w-5" /> 
                <span className="sr-only">إغلاق الدردشة</span>
              </Button>
            </div>

            {/* Chat Body */}
            <div className="flex h-96 flex-col">
              <div
                ref={scrollContainerRef}
                className="flex-1 space-y-4 overflow-y-auto px-4 py-4 text-sm scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
                style={{ direction: 'rtl' }}
              >
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`max-w-[85%] px-3 py-2 leading-relaxed shadow-sm text-base ${
                      msg.role === "assistant"
                        ? "bg-gray-100 text-right mr-auto rounded-t-xl rounded-bl-xl rounded-br-3xl text-gray-800"
                        : "bg-blue-600 text-white text-right ml-auto rounded-t-xl rounded-br-xl rounded-bl-3xl"
                    }`}
                  >
                    {msg.content}
                  </div>
                ))}

                {isLoading && (
                  <div className="flex items-center gap-2 text-gray-500 mr-auto">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    جارٍ التفكير...
                  </div>
                )}
              </div>

              {/* Chat Input & Send Button (Enhanced) */}
              <form onSubmit={sendMessage} className="border-t border-gray-100 bg-white p-3">
                {/* items-center is changed to items-end to ensure the button aligns vertically with the bottom of the textarea */}
                <div className="flex items-end gap-2"> 
                    <Textarea
                        value={input}
                        onChange={(event: any) => setInput(event.target.value)}
                        placeholder="اكتب سؤالك عن الصحراء المغربية..."
                        rows={2} // Setting rows to 2 for better default visibility
                        className="flex-1 resize-none border-gray-200 focus:border-blue-500 rounded-xl text-gray-700 placeholder-gray-400"
                    />
                    <Button 
                        type="submit" 
                        disabled={isLoading || !input.trim()} 
                        // The button size and padding ensure the icon is vertically centered relative to its own container.
                        className="flex items-center justify-center flex-shrink-0 h-11 w-11 !p-0 bg-white border border-gray-200 text-blue-600 shadow-sm hover:bg-gray-50 hover:border-blue-300 rounded-xl"
                    >
                        {isLoading ? (
                            <Loader2 className="h-6 w-6 animate-spin text-gray-500" /> 
                        ) : (
                            <Send className="h-6 w-6" /> 
                        )}
                    </Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Floating Button (Main Chat Toggle) */}
        <Button
          onClick={toggleOpen}
          className="flex items-center gap-2 rounded-full !bg-blue-600 p-4 text-white shadow-2xl hover:shadow-3xl"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="font-extrabold text-lg">دليل الصحراء</span>
        </Button>
      </div>
    </>
  );
};

export default App;
