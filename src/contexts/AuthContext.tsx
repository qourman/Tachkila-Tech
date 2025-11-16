import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { toast } from "sonner";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  city: string;
  role?: string;
  isSubscriber: boolean;
  subscriptionPlan: SubscriptionPlan | null;
};

export type SubscriptionPlan = "monthly" | "yearly";

type StoredUser = {
  id: string;
  name: string;
  email: string;
  city?: string;
  role?: string;
  isSubscriber?: boolean;
  subscriptionPlan?: SubscriptionPlan | null;
  password: string;
};

type RegisterPayload = {
  name: string;
  email: string;
  password: string;
  city: string;
  role?: string;
};

type LoginPayload = {
  email: string;
  password: string;
};

type AuthContextValue = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  register: (payload: RegisterPayload) => Promise<void>;
  login: (payload: LoginPayload) => Promise<void>;
  logout: () => void;
  setSubscriberStatus: (nextStatus: boolean, plan?: SubscriptionPlan | null) => void;
};

const USERS_KEY = "tachkila-auth-users";
const SESSION_KEY = "tachkila-auth-session";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const toAuthUser = (entry: StoredUser): AuthUser => ({
  id: entry.id,
  name: entry.name,
  email: entry.email,
  city: entry.city ?? "",
  role: entry.role,
  isSubscriber: Boolean(entry.isSubscriber),
  subscriptionPlan: entry.subscriptionPlan ?? null,
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadSession = useCallback(() => {
    if (typeof window === "undefined") {
      setIsLoading(false);
      return;
    }
    try {
      const usersRaw = localStorage.getItem(USERS_KEY);
      const sessionEmail = localStorage.getItem(SESSION_KEY);
      if (!usersRaw || !sessionEmail) {
        setIsLoading(false);
        return;
      }

      const storedUsers: StoredUser[] = JSON.parse(usersRaw);
      const found = storedUsers.find((entry) => entry.email === sessionEmail);
      if (found) {
        setUser(toAuthUser(found));
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
    } catch (error) {
      console.error("Failed to load session", error);
      localStorage.removeItem(SESSION_KEY);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSession();
  }, [loadSession]);

  const persistUsers = useCallback((users: StoredUser[]) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }, []);

  const register = useCallback(
    async ({ name, email, password, city, role }: RegisterPayload) => {
      const trimmedEmail = email.trim().toLowerCase();
      const trimmedName = name.trim();
      const trimmedCity = city.trim();
      if (!trimmedEmail || !trimmedName || !password.trim() || !trimmedCity) {
        throw new Error("الرجاء إدخال بيانات صالحة");
      }

      const usersRaw = localStorage.getItem(USERS_KEY);
      const storedUsers: StoredUser[] = usersRaw ? JSON.parse(usersRaw) : [];

      const existing = storedUsers.some((entry) => entry.email === trimmedEmail);
      if (existing) {
        throw new Error("هذا البريد مسجّل مسبقًا. حاول تسجيل الدخول");
      }

      const newUser: StoredUser = {
        id: crypto.randomUUID(),
        name: trimmedName,
        email: trimmedEmail,
        city: trimmedCity,
        password,
        role: role ?? "member",
        isSubscriber: false,
        subscriptionPlan: null,
      };

      const updatedUsers = [newUser, ...storedUsers].slice(0, 50);
      persistUsers(updatedUsers);
      localStorage.setItem(SESSION_KEY, trimmedEmail);

      setUser(toAuthUser(newUser));
      setIsLoading(false);
      toast.success("تم إنشاء حسابك بنجاح! 🎉");
    },
    [persistUsers],
  );

  const login = useCallback(async ({ email, password }: LoginPayload) => {
    const trimmedEmail = email.trim().toLowerCase();
    const usersRaw = localStorage.getItem(USERS_KEY);
    const storedUsers: StoredUser[] = usersRaw ? JSON.parse(usersRaw) : [];
    const found = storedUsers.find((entry) => entry.email === trimmedEmail);

    if (!found || found.password !== password) {
      throw new Error("بيانات تسجيل الدخول غير صحيحة");
    }

    localStorage.setItem(SESSION_KEY, trimmedEmail);
    setUser(toAuthUser(found));
    setIsLoading(false);
    toast.success("مرحبًا بعودتك! 🌞");
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
    setIsLoading(false);
    toast.success("تم تسجيل الخروج بنجاح");
  }, []);

  const updateStoredUser = useCallback(
    (email: string, updater: (entry: StoredUser) => StoredUser) => {
      try {
        const usersRaw = localStorage.getItem(USERS_KEY);
        if (!usersRaw) return;

        const storedUsers: StoredUser[] = JSON.parse(usersRaw);
        const updatedUsers = storedUsers.map((entry) =>
          entry.email === email ? updater(entry) : entry,
        );
        persistUsers(updatedUsers);
      } catch (error) {
        console.error("Failed to update stored user", error);
      }
    },
    [persistUsers],
  );

  const setSubscriberStatus = useCallback(
    (nextStatus: boolean, plan: SubscriptionPlan | null = null) => {
      setUser((prev) => {
        if (!prev) return prev;

        const updatedUser: AuthUser = {
          ...prev,
          isSubscriber: nextStatus,
          subscriptionPlan: nextStatus ? plan : null,
        };

        updateStoredUser(prev.email, (entry) => ({
          ...entry,
          isSubscriber: nextStatus,
          subscriptionPlan: nextStatus ? plan : null,
        }));

        return updatedUser;
      });
    },
    [updateStoredUser],
  );

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      register,
      login,
      logout,
      setSubscriberStatus,
    }),
    [user, isLoading, register, login, logout, setSubscriberStatus],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
