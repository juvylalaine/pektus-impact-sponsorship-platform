import { useState } from "react";
import {
  X,
  Mail,
  ArrowRight,
  CheckCircle,
  Loader2,
  Users,
  HandHeart,
  LogIn,
} from "lucide-react";
import { supabase } from "../supabaseClient";
import { projectId } from "/utils/supabase/info";
import { AuthModalContext } from "../context/AuthContext";

interface AuthModalProps {
  context: AuthModalContext;
  onClose?: () => void;
  mode?: "modal" | "page";
}

type Step = "intent" | "options" | "email" | "check-email";
type Intent = "get-support" | "give-support" | "returning";

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

// Copy for the auth options + email steps, keyed by intent/context
const AUTH_COPY: Record<
  string,
  {
    title: string;
    subtitle: string;
    cta: string;
  }
> = {
  "get-support": {
    title: "Create your free profile",
    subtitle:
      "Join athletes, teams and clubs building a fairer, impact-led sponsorship community.",
    cta: "Continue",
  },
  "give-support": {
    title: "Start making an impact",
    subtitle:
      "Create your sponsor account and connect with athletes who share your values.",
    cta: "Continue",
  },
  returning: {
    title: "Welcome back",
    subtitle:
      "Sign in to access your account. No password needed — we'll email you a link.",
    cta: "Sign in",
  },
  athlete: {
    title: "Almost there",
    subtitle:
      "Create a free account to publish your profile and get discovered by sponsors.",
    cta: "Continue",
  },
  sponsor: {
    title: "Join as a supporter",
    subtitle:
      "Create your account to connect with athletes and track your impact.",
    cta: "Continue",
  },
  support: {
    title: "Sign in to give support",
    subtitle: "Create a free account to send support and track your giving.",
    cta: "Continue",
  },
  login: {
    title: "Welcome back",
    subtitle: "Sign in to your account. No password needed.",
    cta: "Sign in",
  },
};

export function AuthModal({
  context,
  onClose,
  mode = "modal",
}: AuthModalProps) {
  const initialStep: Step = context === "login" ? "intent" : "options";
  const [step, setStep] = useState<Step>(initialStep);
  const [intent, setIntent] = useState<Intent>(
    context === "athlete"
      ? "get-support"
      : context === "sponsor" || context === "support"
        ? "give-support"
        : "returning",
  );
  const [email, setEmail] = useState("");
  const [isLoadingGoogle, setIsLoadingGoogle] = useState(false);
  const [isLoadingEmail, setIsLoadingEmail] = useState(false);
  const [error, setError] = useState("");

  const copyKey =
    step === "options" || step === "email"
      ? context === "login"
        ? intent
        : context
      : context;
  const copy = AUTH_COPY[copyKey] ?? AUTH_COPY["login"];

  const saveIntent = (chosen: Intent) => {
    localStorage.setItem("pektus_auth_intent", chosen);
    if (window.location.pathname !== "/login") {
      localStorage.setItem(
        "pektus_auth_return_to",
        window.location.pathname + window.location.search,
      );
    }
  };

  const handleIntentSelect = (chosen: Intent) => {
    setIntent(chosen);
    saveIntent(chosen);
    setStep("options");
  };

  const handleGoogleSignIn = async () => {
  if (localStorage.getItem("pektus_pending_support")) {
    setError(
      "Google sign-in is not available for support intentions yet. Please use email verification to continue."
    );
    return;
  }

  saveIntent(intent);
  setIsLoadingGoogle(true);
  setError("");

  try {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    });

    if (error) throw error;
  } catch (err: any) {
    setError(err.message || "Failed to sign in with Google.");
    setIsLoadingGoogle(false);
  }
};

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    saveIntent(intent);
    setIsLoadingEmail(true);
    setError("");

    try {
      const supportRaw = localStorage.getItem("pektus_pending_support");
      let emailRedirectTo = window.location.origin;

      // Save the support intention before sending the verification email.
      if (supportRaw) {
        let support: any;

        try {
          support = JSON.parse(supportRaw);
        } catch {
          throw new Error(
            "Your saved support details are invalid. Please try again.",
          );
        }

        const response = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-289cefc2/support-intents`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              athlete_id: support.athlete_id,
              email: email.trim().toLowerCase(),
              amount: support.amount,
              currency_code: "GBP",
              category: support.category,
              message: support.message || null,
            }),
          },
        );

        const result = await response.json();

        if (!response.ok || !result.success || !result.claim_token) {
          throw new Error(
            result.error || "We couldn't save your support intention.",
          );
        }

        const redirectUrl = new URL(
          "/complete-support",
          window.location.origin,
        );
        redirectUrl.searchParams.set("support_token", result.claim_token);

        emailRedirectTo = redirectUrl.toString();
      }

      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: {
          emailRedirectTo,
          shouldCreateUser: true,
        },
      });

      if (error) throw error;

      setStep("check-email");
    } catch (err: any) {
      setError(err.message || "Failed to send magic link.");
    } finally {
      setIsLoadingEmail(false);
    }
  };

  return (
    <div
      className={
        mode === "modal"
          ? "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          : "w-full flex items-center justify-center"
      }
    >
      <div className="relative w-full max-w-md">
        <div className="relative bg-white/97 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden">
          {/* Accent bar */}
          <div className="h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

          <div className="p-8">
            {/* Close */}
            {mode === "modal" && onClose && (
              <button
                onClick={onClose}
                aria-label="Close sign in"
                className="absolute top-5 right-5 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            )}

            {/* Logo mark */}
            <div className="flex justify-center mb-6">
              <div className="w-14 h-14 rounded-tl-none rounded-tr-xl rounded-bl-xl rounded-br-none bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl tracking-tight">
                  P
                </span>
              </div>
            </div>

            {/* ── Check your email ── */}
            {step === "check-email" ? (
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Check your inbox
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed">
                  We sent a magic link to{" "}
                  <span className="font-semibold text-gray-800">{email}</span>.
                  <br />
                  Click it to sign in — no password needed.
                </p>
                <p className="text-xs text-gray-400 mt-5">
                  Didn't get it?{" "}
                  <button
                    onClick={() => {
                      setStep("email");
                      setError("");
                    }}
                    className="text-indigo-600 hover:underline font-medium"
                  >
                    Resend link
                  </button>
                </p>
              </div>
            ) : /* ── Email input ── */
            step === "email" ? (
              <div>
                <button
                  onClick={() => {
                    setStep("options");
                    setError("");
                  }}
                  className="text-xs text-indigo-600 hover:underline mb-5 flex items-center gap-1"
                >
                  ← Back
                </button>
                <h2 className="text-2xl font-bold text-gray-900 mb-1">
                  {copy.title}
                </h2>
                <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                  {copy.subtitle}
                </p>

                <form onSubmit={handleEmailSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Email address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      autoFocus
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm"
                    />
                  </div>
                  {error && (
                    <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={isLoadingEmail}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isLoadingEmail ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <Mail className="w-4 h-4" />
                        Send magic link
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>

                <p className="text-xs text-gray-400 text-center mt-5 leading-relaxed">
                  New or returning — this link works either way.
                </p>
              </div>
            ) : /* ── Intent selection (login context only) ── */
            step === "intent" ? (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-1 text-center">
                  Welcome to Pektus
                </h2>
                <p className="text-gray-500 text-sm text-center mb-7 leading-relaxed">
                  What brings you here today?
                </p>

                <div className="space-y-3">
                  {/* Get support */}
                  <button
                    onClick={() => handleIntentSelect("get-support")}
                    className="w-full flex items-center gap-4 px-5 py-4 bg-indigo-50 hover:bg-indigo-100 border-2 border-indigo-100 hover:border-indigo-300 rounded-2xl transition-all text-left group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">
                        I need support
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Athlete, team, or community programme
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-400 ml-auto group-hover:text-indigo-600 transition-colors" />
                  </button>

                  {/* Give support */}
                  <button
                    onClick={() => handleIntentSelect("give-support")}
                    className="w-full flex items-center gap-4 px-5 py-4 bg-purple-50 hover:bg-purple-100 border-2 border-purple-100 hover:border-purple-300 rounded-2xl transition-all text-left group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <HandHeart className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">
                        I want to give support
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Individual, business, or organisation
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-400 ml-auto group-hover:text-purple-600 transition-colors" />
                  </button>

                  {/* Returning user */}
                  <button
                    onClick={() => handleIntentSelect("returning")}
                    className="w-full flex items-center justify-center gap-2 py-3 text-sm text-gray-500 hover:text-indigo-600 transition-colors"
                  >
                    <LogIn className="w-4 h-4" />
                    Already have an account? Sign in
                  </button>
                </div>
              </div>
            ) : (
              /* ── Auth options (Google + Email) ── */
              <div>
                {context === "login" && (
                  <button
                    onClick={() => {
                      setStep("intent");
                      setError("");
                    }}
                    className="text-xs text-indigo-600 hover:underline mb-5 flex items-center gap-1"
                  >
                    ← Back
                  </button>
                )}
                <h2 className="text-2xl font-bold text-gray-900 mb-1 text-center">
                  {copy.title}
                </h2>
                <p className="text-gray-500 text-sm text-center mb-7 leading-relaxed">
                  {copy.subtitle}
                </p>

                <div className="space-y-3">
                  <button
                    onClick={handleGoogleSignIn}
                    disabled={isLoadingGoogle}
                    className="w-full flex items-center justify-center gap-3 py-3.5 px-4 bg-white border-2 border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all font-semibold text-gray-700 shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isLoadingGoogle ? (
                      <Loader2 className="w-5 h-5 animate-spin text-gray-400" />
                    ) : (
                      <GoogleIcon />
                    )}
                    Continue with Google
                  </button>

                  <div className="relative flex items-center gap-3 py-1">
                    <div className="flex-1 h-px bg-gray-200" />
                    <span className="text-xs text-gray-400 font-medium">
                      or
                    </span>
                    <div className="flex-1 h-px bg-gray-200" />
                  </div>

                  <button
                    onClick={() => setStep("email")}
                    className="w-full flex items-center justify-center gap-3 py-3.5 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all font-semibold shadow-md"
                  >
                    <Mail className="w-5 h-5" />
                    Continue with Email
                  </button>
                </div>

                {error && (
                  <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2 mt-4 text-center">
                    {error}
                  </p>
                )}

                <p className="text-xs text-gray-400 text-center mt-6 leading-relaxed">
                  New or returning — just continue and we'll handle the rest.{" "}
                  <br />
                  By continuing you agree to our{" "}
                  <a
                    href="/legal#terms-of-use"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 hover:underline"
                  >
                    Terms
                  </a>{" "}
                  &amp;{" "}
                  <a
                    href="/legal#privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 hover:underline"
                  >
                    Privacy Policy
                  </a>
                  .
                </p>
                <p className="text-[11px] text-gray-400 text-center mt-3 leading-relaxed">
                  We use your account only to secure your profile, support
                  activity, and access to Pektus.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
