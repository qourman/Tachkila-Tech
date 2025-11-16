import { createContext, useCallback, useContext, useMemo, type ReactNode } from "react";
import { useAuth, type SubscriptionPlan } from "./AuthContext";

type SubscriptionContextValue = {
  isSubscriber: boolean;
  plan: SubscriptionPlan | null;
  subscribe: (plan: SubscriptionPlan) => void;
  unsubscribe: () => void;
};

const SubscriptionContext = createContext<SubscriptionContextValue | undefined>(undefined);

export const SubscriptionProvider = ({ children }: { children: ReactNode }) => {
  const { user, isAuthenticated, setSubscriberStatus } = useAuth();

  const subscribe = useCallback((plan: SubscriptionPlan) => {
    if (!isAuthenticated || !user) {
      throw new Error("AUTH_REQUIRED");
    }
    setSubscriberStatus(true, plan);
  }, [isAuthenticated, setSubscriberStatus, user]);

  const unsubscribe = useCallback(() => {
    if (!isAuthenticated || !user) {
      throw new Error("AUTH_REQUIRED");
    }
    setSubscriberStatus(false, null);
  }, [isAuthenticated, setSubscriberStatus, user]);

  const value = useMemo(
    () => ({
      isSubscriber: Boolean(user?.isSubscriber),
      plan: user?.subscriptionPlan ?? null,
      subscribe,
      unsubscribe,
    }),
    [user?.isSubscriber, user?.subscriptionPlan, subscribe, unsubscribe],
  );

  return <SubscriptionContext.Provider value={value}>{children}</SubscriptionContext.Provider>;
};

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);

  if (!context) {
    throw new Error("useSubscription must be used within a SubscriptionProvider");
  }

  return context;
};
