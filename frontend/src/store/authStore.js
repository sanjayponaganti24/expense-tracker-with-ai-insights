import { create } from "zustand";
import { persist } from "zustand/middleware";
import toast from "react-hot-toast";
import { api, setAuthToken } from "../api/http";

const getErrorMessage = (error) => {
  const message =
    error?.response?.data?.message ??
    error?.response?.data?.error ??
    error?.message ??
    "Something went wrong";
  return typeof message === "string" ? message : "Something went wrong";
};

export const useAuthStore = create(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      status: "idle", // idle | loading | authenticated

      hydrateAuthHeader: () => {
        const token = get().token;
        setAuthToken(token);
      },

      login: async ({ email, password }) => {
        set({ status: "loading" });
        try {
          const res = await api.post("/user-api/login", { email, password });
          const token = res.data?.token ?? null;
          const user = res.data?.payload ?? null;
          setAuthToken(token);
          set({ token, user, status: "authenticated" });
          toast.success("Login success");
          return { token, user };
        } catch (error) {
          set({ status: "idle" });
          toast.error(getErrorMessage(error));
          throw error;
        }
      },

      register: async (formData) => {
        set({ status: "loading" });
        try {
          await api.post("/user-api/users", formData);
          set({ status: "idle" });
          toast.success("Registered");
        } catch (error) {
          set({ status: "idle" });
          toast.error(getErrorMessage(error));
          throw error;
        }
      },

      logout: async () => {
        try {
          await api.get("/user-api/logout");
        } catch {
          // ignore network errors on logout
        }
        setAuthToken(null);
        set({ token: null, user: null, status: "idle" });
        toast.success("Logged out");
      },
    }),
    {
      name: "expense-tracker-auth",
      partialize: (state) => ({ token: state.token, user: state.user }),
      onRehydrateStorage: () => (state) => {
        state?.hydrateAuthHeader?.();
      },
    },
  ),
);

