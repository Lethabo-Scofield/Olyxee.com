import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import SEO from "../components/SEO";
import Header from "../components/header";
import Footer from "../components/footer";

const signupCopy = {
  general: {
    title: "Follow our research",
    description: "Get updates on Olyxee research, releases, and products.",
    submit: "Join the waitlist",
    success: "You’re on the list.",
    seoTitle: "Olyxee research and product updates",
  },
  api: {
    title: "Request API access",
    description: "Tell us what you’d like to build with Olyxee.",
    submit: "Join the API waitlist",
    success: "Thanks for your interest.",
    seoTitle: "API access | Olyxee",
  },
};

const fieldClass = "mt-2 block w-full rounded-md border border-neutral-300 bg-white px-3 py-3 text-base text-neutral-950 focus-visible:border-neutral-950 focus-visible:outline-2 focus-visible:outline-neutral-950";

export default function SignUp() {
  const router = useRouter();
  const tool = router.query.tool === "api" ? "api" : "general";
  const copy = signupCopy[tool];
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<{ tool: typeof tool; message?: string } | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (success?.tool !== "api") return;
    const timer = setTimeout(() => { void router.push("/docs"); }, 1500);
    return () => clearTimeout(timer);
  }, [success, router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const fields = new FormData(event.currentTarget);
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tool,
          name: fields.get("name"),
          email: fields.get("email"),
          company: fields.get("company") ?? "",
          business: fields.get("business") ?? "",
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Something went wrong. Please try again.");
      setSuccess({ tool, message: typeof result.message === "string" ? result.message : undefined });
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <SEO title={copy.seoTitle} description={copy.description} path="/signup" />
      <Header />
      <main className="editorial-shell pb-20 pt-28 sm:pb-28 sm:pt-36">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2 md:gap-16 lg:gap-24">
          <div>
            <h1 className="text-4xl font-medium leading-none tracking-tight sm:text-5xl lg:text-6xl">
              {copy.title}
            </h1>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-neutral-600 sm:text-lg">{copy.description}</p>
            {tool === "api" && <Link href="/docs" className="editorial-text-link mt-3">Read the documentation</Link>}
          </div>

          {success ? (
            <div role="status" className="min-w-0">
              <h2 className="text-2xl font-medium tracking-tight">{signupCopy[success.tool].success}</h2>
              {success.message && <p className="mt-3 text-sm text-neutral-600">{success.message}</p>}
              <Link href={success.tool === "api" ? "/docs" : "/"} className="editorial-text-link mt-4">
                {success.tool === "api" ? "Go to documentation" : "Back to home"}
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} aria-busy={submitting} className="min-w-0">
              <fieldset disabled={submitting} className="space-y-5 disabled:opacity-70">
                <div>
                  <label htmlFor="name" className="text-sm font-medium">Full name</label>
                  <input id="name" name="name" autoComplete="name" required maxLength={120} className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-medium">Email address</label>
                  <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} className={fieldClass} />
                </div>

                {tool === "api" && (
                  <>
                    <div>
                      <label htmlFor="company" className="text-sm font-medium">Company</label>
                      <input id="company" name="company" autoComplete="organization" required maxLength={200} className={fieldClass} />
                    </div>
                    <div>
                      <label htmlFor="business" className="text-sm font-medium">What would you build with the API?</label>
                      <textarea id="business" name="business" rows={4} required maxLength={2000} className={fieldClass} />
                    </div>
                  </>
                )}

                {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
                <button type="submit" className="editorial-button w-full sm:w-auto">
                  {submitting ? "Submitting…" : copy.submit}
                </button>
              </fieldset>

              <p className="mt-4 text-xs leading-relaxed text-neutral-600">
                By signing up, you agree to our{" "}
                <Link href="/terms" className="text-neutral-950 underline underline-offset-2">Terms</Link>
                {" "}and{" "}
                <Link href="/privacy" className="text-neutral-950 underline underline-offset-2">Privacy Policy</Link>.
              </p>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
