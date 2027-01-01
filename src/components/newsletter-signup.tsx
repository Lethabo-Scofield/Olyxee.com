import { useId, useState, type FormEvent } from "react";

export default function NewsletterSignup({ dark = false }: { dark?: boolean }) {
  const secondary = dark ? "text-neutral-400" : "text-neutral-600";
  const inputColor = dark ? "border-neutral-600 bg-neutral-950 text-white" : "border-neutral-300 bg-white text-neutral-950";
  const emailId = useId();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    setPending(true);
    setMessage("");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const result = await response.json();
      setSubscribed(response.ok);
      setMessage(result.message);
    } catch {
      setMessage("We couldn’t complete your subscription. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="max-w-sm lg:justify-self-end">
      <h3 className="mb-3 text-sm font-medium">Subscribe to Olyxee updates</h3>
      <p className={`mb-4 text-sm ${secondary}`}>Get research releases and company news by email.</p>
      {!subscribed && (
        <form onSubmit={subscribe} className="flex flex-col gap-2 sm:flex-row">
          <label htmlFor={emailId} className="sr-only">Email address</label>
          <input
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Email address"
            required
            maxLength={254}
            className={`min-w-0 flex-1 rounded-md border px-3 py-2.5 text-sm placeholder:text-neutral-500 ${inputColor}`}
          />
          <button type="submit" disabled={pending}
            className={`editorial-button self-start disabled:opacity-70 ${dark ? "bg-white text-neutral-900" : ""}`}>
            {pending ? "Subscribing…" : "Subscribe"}
          </button>
        </form>
      )}
      <p aria-live="polite" className="mt-3 text-sm">{message}</p>
    </div>
  );
}
