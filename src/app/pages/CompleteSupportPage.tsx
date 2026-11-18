import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { projectId } from "/utils/supabase/info";

type SupportStatus = "waiting" | "submitting" | "success" | "error" | "missing";

export function CompleteSupportPage() {
  const navigate = useNavigate();
  const { session, isLoading } = useAuth();

  const started = useRef(false);

  const [claimToken, setClaimToken] = useState<string | null>(null);
  const [status, setStatus] = useState<SupportStatus>("waiting");
  const [message, setMessage] = useState("");

  
  // Read the token and preserve it temporarily for page refresh recovery.
  useLayoutEffect(() => {
    const url = new URL(window.location.href);
    let token = url.searchParams.get("support_token");

    // Save the token before removing it from the URL.
    if (token) {
      try {
        sessionStorage.setItem("pektus_support_claim_token", token);
      } catch {
        // Continue using the in-memory token if storage is unavailable.
      }
    } else {
      // Recover the token if the page was refreshed.
      try {
        token = sessionStorage.getItem("pektus_support_claim_token");
      } catch {
        // Storage may be unavailable.
      }
    }

    // Remove the token from the visible URL.
    if (url.searchParams.has("support_token")) {
      url.searchParams.delete("support_token");

      window.history.replaceState(
        window.history.state,
        "",
        `${url.pathname}${url.search}${url.hash}`,
      );
    }

    if (token) {
      setClaimToken(token);
      setStatus("waiting");
    } else {
      setStatus("missing");
    }
  }, []);


  const claimSupport = useCallback(async () => {
    if (!claimToken || !session) return;

    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-289cefc2/claim-support-intent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({
            claim_token: claimToken,
          }),
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "We could not record your support intention.",
        );
      }

      localStorage.removeItem("pektus_pending_support");
      localStorage.removeItem("pektus_auth_return_to");
      sessionStorage.removeItem("pektus_support_claim_token");

      setStatus("success");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "We could not record your support intention.",
      );
      setStatus("error");
    }
  }, [claimToken, session]);

  // Wait for Supabase to restore the verified session.
useEffect(() => {
  if (isLoading || !claimToken || started.current) return;

  if (!session) {
    setStatus("error");
    setMessage(
      "Your email link was opened, but we couldn't restore your sign-in session. Please sign in using the same email address and try again."
    );
    return;
  }

  started.current = true;
  void claimSupport();
}, [claimToken, session, isLoading, claimSupport]);

  const retry = () => {
    if (!session || !claimToken) return;

    started.current = true;
    void claimSupport();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0a0a14] px-5 py-28">
      <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-white/[0.045] p-8 text-center shadow-2xl sm:p-10">
        {status === "waiting" && (
          <>
            <Loader2 className="mx-auto size-10 animate-spin text-[#a78bfa]" />
            <h1 className="mt-6 text-2xl font-bold text-white">
              Verifying your support
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-white/50">
              Please wait while we securely verify your account.
            </p>
          </>
        )}

        {status === "submitting" && (
          <>
            <Loader2 className="mx-auto size-10 animate-spin text-[#a78bfa]" />
            <h1 className="mt-6 text-2xl font-bold text-white">
              Recording your support
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-white/50">
              Your email has been verified. We are recording your support
              intention.
            </p>
          </>
        )}

        {status === "success" && (
          <>
            <CheckCircle2 className="mx-auto size-12 text-emerald-400" />
            <h1 className="mt-6 text-2xl font-bold text-white">
              Your interest is recorded
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-white/50">
              Thank you for expressing your support. Your intention has been
              securely recorded, and Pektus can now help coordinate the next
              step.
            </p>
          </>
        )}

        {(status === "error" || status === "missing") && (
          <>
            <AlertCircle className="mx-auto size-12 text-amber-300" />
            <h1 className="mt-6 text-2xl font-bold text-white">
              {status === "missing"
                ? "No support intention found"
                : "We couldn't complete your support"}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-white/50">
              {status === "missing"
                ? "This link may be incomplete. Please return to the athlete's profile and try again."
                : message}
            </p>
          </>
        )}

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          {status === "error" && session && claimToken && (
            <button
              onClick={retry}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#7c3aed] px-5 text-sm font-bold text-white hover:bg-[#6d28d9]"
            >
              <RefreshCw className="size-4" />
              Try again
            </button>
          )}

          {status === "success" && (
            <button
              onClick={() => navigate("/community")}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#7c3aed] px-5 text-sm font-bold text-white hover:bg-[#6d28d9]"
            >
              Explore the community
              <ArrowRight className="size-4" />
            </button>
          )}

          {(status === "error" || status === "missing") && (
            <button
              onClick={() => navigate("/community")}
              className="inline-flex h-11 items-center justify-center rounded-full border border-white/15 px-5 text-sm font-bold text-white"
            >
              Explore the community
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
