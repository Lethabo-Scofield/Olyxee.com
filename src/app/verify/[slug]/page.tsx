import type { Metadata } from "next";
import { cache } from "react";
import Link from "next/link";
import Image from "next/image";
import { Briefcase, Building2, CalendarDays, Download, FileText, Quote, Sparkles, UserRound } from "lucide-react";
import { parseBullets, parseSkills } from "@/lib/verify-text";
import { getPublicAvatar } from "@/lib/verify-profile";
import ShareButton from "./share-button";

export const dynamic = "force-dynamic";

const ADMIN_API_BASE_URL =
  process.env.ADMIN_API_BASE_URL || "https://admin.olyxee.com";

interface VerifiedCredential {
  verified: true;
  status?: string;
  credentialNumber: string;
  fullName: string;
  programmeTitle: string;
  skillsDemonstrated?: string;
  /** Job role / position held, e.g. "AI Engineering Intern" */
  position?: string;
  /** Department or team, when provided by the admin API */
  department?: string;
  startDate?: string;
  completionDate?: string;
  supervisorName?: string;
  issueDate?: string;
  /** Newline-separated list of projects completed */
  projectsCompleted?: string;
  /** Newline-separated list of responsibilities */
  responsibilities?: string;
  publicRecommendation?: string;
  founderName?: string;
  founderTitle?: string;
  founderRecommendation?: string;
  managerName?: string;
  managerTitle?: string;
  managerRecommendation?: string;
  /** Which document types exist for this credential */
  documents?: unknown;
  /** Legacy document availability flags */
  hasCertificatePreview?: boolean;
  hasCertificatePdf?: boolean;
  hasLetterPdf?: boolean;
}

type CredentialResult =
  | { state: "verified"; data: VerifiedCredential; token: string }
  | { state: "invalid"; status: string; credentialNumber: string }
  | { state: "not_found" }
  | { state: "unavailable" };

/**
 * Extract the secure token from a credential code.
 * The token is everything after "OLX-CERT-YYYY-NNNN-" and may itself
 * contain dashes and underscores, so never split on "-".
 */
function extractToken(slug: string): string | null {
  return slug.match(/^OLX-CERT-\d{4}-\d{4}-(.+)$/)?.[1] ?? null;
}

/** True when the credential's documents include the given type (supports array or object shapes). */
function hasDocument(data: VerifiedCredential, type: string, legacyFlag?: boolean): boolean {
  if (legacyFlag) return true;
  const docs = data.documents;
  if (Array.isArray(docs)) {
    return docs.some((d) =>
      typeof d === "string"
        ? d.toLowerCase().includes(type)
        : typeof d === "object" && d !== null && String((d as { type?: unknown }).type ?? "").toLowerCase().includes(type)
    );
  }
  if (typeof docs === "object" && docs !== null) {
    for (const [key, val] of Object.entries(docs as Record<string, unknown>)) {
      if (key.toLowerCase().includes(type) && val) return true;
    }
  }
  return false;
}

const fetchCredential = cache(async (slug: string): Promise<CredentialResult> => {
  let decoded: string;
  try {
    decoded = decodeURIComponent(slug);
  } catch {
    return { state: "not_found" };
  }
  const token = extractToken(decoded);
  if (!token) return { state: "not_found" };

  try {
    const res = await fetch(
      `${ADMIN_API_BASE_URL}/api/public/credentials/${encodeURIComponent(token)}`,
      { cache: "no-store" }
    );

    if (res.status === 404) return { state: "not_found" };
    if (!res.ok) return { state: "unavailable" };

    const data = await res.json();
    if (data.verified === true) {
      return { state: "verified", data, token };
    }
    if (data.verified === false) {
      return {
        state: "invalid",
        status: typeof data.status === "string" ? data.status : "",
        credentialNumber: data.credentialNumber || "",
      };
    }
    return { state: "not_found" };
  } catch (err) {
    console.error("[verify] credential fetch failed:", err);
    return { state: "unavailable" };
  }
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const result = await fetchCredential(slug);

  if (result.state === "verified") {
    return {
      title: `Verified: ${result.data.fullName} — ${result.data.programmeTitle} | Olyxee`,
      description: `Authoritative verification record for ${result.data.fullName}'s ${result.data.programmeTitle} credential, issued by Olyxee.`,
      robots: { index: false, follow: false },
    };
  }
  if (result.state === "invalid") {
    return {
      title:
        result.status === "EXPIRED"
          ? "Credential Expired | Olyxee"
          : "Credential Revoked | Olyxee",
      robots: { index: false, follow: false },
    };
  }
  if (result.state === "unavailable") {
    return {
      title: "Verification Temporarily Unavailable | Olyxee",
      robots: { index: false, follow: false },
    };
  }
  return {
    title: "Credential Not Found | Olyxee",
    robots: { index: false, follow: false },
  };
}

/** Returns a trimmed non-empty string, or null for any other value. */
function asText(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed || null;
}

/** Formats a date-only string (YYYY-MM-DD) deterministically in UTC. */
function formatCredentialDate(d: string): string {
  const parsed = new Date(/^\d{4}-\d{2}-\d{2}$/.test(d) ? `${d}T00:00:00Z` : d);
  if (isNaN(parsed.getTime())) return d;
  return parsed.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default async function VerifyCredentialPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await fetchCredential(slug);
  const avatarUrl =
    result.state === "verified"
      ? await getPublicAvatar(
          ADMIN_API_BASE_URL,
          `${result.data.credentialNumber}-${result.token}`
        )
      : null;

  return (
    <div className="verify-page min-h-[100dvh] bg-[#f5f5f7] text-gray-900">
      <main className="mx-auto w-full max-w-3xl px-4 py-6 sm:py-10">
        <header className="mb-6 flex items-center justify-between gap-4 px-1">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-lg outline-none transition-opacity hover:opacity-75 focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-label="Olyxee home"
          >
            <Image
              src="/Logo/Olyxee_Logo_ClearBack.png"
              alt="Olyxee logo"
              width={32}
              height={32}
              unoptimized
              className="h-8 w-8 select-none"
            />
            <span className="text-sm font-semibold tracking-tight">Olyxee Credentials</span>
          </Link>
          <span className="text-right text-[11px] font-medium uppercase tracking-[0.12em] text-gray-500">
            Public verification
          </span>
        </header>

        {result.state === "verified" && (
          <VerifiedView data={result.data} token={result.token} avatarUrl={avatarUrl} />
        )}
        {result.state === "invalid" && (
          <StatusCard
            tone="revoked"
            title={
              result.status === "EXPIRED"
                ? "Credential expired"
                : "Credential revoked"
            }
            body={`This credential${
              result.credentialNumber ? ` (${result.credentialNumber})` : ""
            } has been ${
              result.status === "EXPIRED" ? "expired" : "revoked"
            } and is no longer valid.`}
          />
        )}
        {result.state === "not_found" && (
          <StatusCard
            tone="neutral"
            title="No credential found"
            body="No credential matches this verification code. Check the URL or contact Olyxee."
          />
        )}
        {result.state === "unavailable" && (
          <StatusCard
            tone="warning"
            title="Verification temporarily unavailable"
            body="We couldn't reach the verification service. Please try again shortly."
          />
        )}

        <p className="mt-8 text-center text-xs text-gray-500">
          Official credential record · Olyxee (Pty) Ltd. For verification inquiries, contact the Olyxee team.
        </p>
      </main>
    </div>
  );
}

const SKILL_CHIP_COLORS = [
  "bg-sky-50 text-sky-800 ring-sky-200",
  "bg-violet-50 text-violet-800 ring-violet-200",
  "bg-amber-50 text-amber-800 ring-amber-200",
  "bg-rose-50 text-rose-800 ring-rose-200",
  "bg-emerald-50 text-emerald-800 ring-emerald-200",
  "bg-indigo-50 text-indigo-800 ring-indigo-200",
  "bg-teal-50 text-teal-800 ring-teal-200",
  "bg-fuchsia-50 text-fuchsia-800 ring-fuchsia-200",
  "bg-orange-50 text-orange-800 ring-orange-200",
  "bg-cyan-50 text-cyan-800 ring-cyan-200",
  "bg-lime-50 text-lime-800 ring-lime-200",
  "bg-pink-50 text-pink-800 ring-pink-200",
];

const ACTION_BUTTON =
  "inline-flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2.5 text-[13px] font-medium text-gray-800 transition-colors hover:bg-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500";

function VerifiedView({
  data,
  token,
  avatarUrl,
}: {
  data: VerifiedCredential;
  token: string;
  avatarUrl: string | null;
}) {
  const documentBaseUrl = `${ADMIN_API_BASE_URL}/api/public/credentials/${encodeURIComponent(token)}`;
  const hasCertificatePdf = hasDocument(data, "certificatepdf", data.hasCertificatePdf);
  const hasLetterPdf = hasDocument(data, "letter", data.hasLetterPdf);
  const hasPreview = hasDocument(data, "preview", data.hasCertificatePreview);

  const skills = parseSkills(data.skillsDemonstrated);
  const projects = parseBullets(data.projectsCompleted);
  const responsibilities = parseBullets(data.responsibilities);

  const position = asText(data.position);
  const department = asText(data.department);
  const programme = asText(data.programmeTitle);
  const issueDate = asText(data.issueDate);
  const supervisorName = asText(data.supervisorName);
  const internshipDates = [asText(data.startDate), asText(data.completionDate)]
    .filter((d): d is string => d !== null)
    .map(formatCredentialDate)
    .join(" – ");

  const recommendations = [
    {
      heading: "Recommendation",
      text: asText(data.publicRecommendation),
      byline: [supervisorName, "Olyxee"],
    },
    {
      heading: "Founder recommendation",
      text: asText(data.founderRecommendation),
      byline: [asText(data.founderName), asText(data.founderTitle)],
    },
    {
      heading: "Manager recommendation",
      text: asText(data.managerRecommendation),
      byline: [asText(data.managerName), asText(data.managerTitle)],
    },
  ].filter((r) => r.text);

  return (
    <div className="animate-[verify-reveal_700ms_ease-out_both] space-y-4">
      {/* Profile */}
      <section className="rounded-[30px] border border-gray-200/70 bg-white p-6 shadow-[0_16px_50px_rgba(0,0,0,0.07)] sm:p-9">
        <div className="flex flex-col items-center text-center">
          <div className="grid h-24 w-24 place-items-center overflow-hidden rounded-full bg-gray-100 ring-4 ring-gray-100">
            {avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={avatarUrl} alt={`${data.fullName} profile`} className="h-full w-full object-cover" />
            ) : (
              <UserRound className="h-11 w-11 text-gray-400" aria-hidden />
            )}
          </div>
          <h1 className="mt-4 text-[28px] font-bold leading-tight tracking-tight text-gray-950 sm:text-[32px]">
            {data.fullName}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/verified-badge.png"
              alt="Verified credential"
              width={36}
              height={36}
              className="ml-2 inline-block h-8 w-8 object-contain align-[-0.15em] sm:h-9 sm:w-9"
            />
          </h1>
          {programme && <p className="mt-1.5 text-[15px] text-gray-600">{programme}</p>}
          <p className="mt-1 font-mono text-[12.5px] text-gray-500">{data.credentialNumber}</p>

          <dl className="mt-5 flex flex-col items-center gap-2.5 text-[13px] text-gray-700 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6">
            {(position || department) && (
              <div className="flex items-center gap-1.5">
                <Briefcase size={15} className="shrink-0 text-gray-400" aria-hidden />
                <dt className="sr-only">Position and department</dt>
                <dd>
                  {position && <span className="font-medium text-gray-900">{position}</span>}
                  {position && department && <span className="text-gray-400"> · </span>}
                  {department && <span className="text-gray-600">{department}</span>}
                </dd>
              </div>
            )}
            {internshipDates && (
              <div className="flex items-center gap-1.5">
                <CalendarDays size={15} className="shrink-0 text-gray-400" aria-hidden />
                <dt className="sr-only">Internship start and completion dates</dt>
                <dd>{internshipDates}</dd>
              </div>
            )}
            {issueDate && (
              <div className="flex items-center gap-1.5">
                <Building2 size={15} className="shrink-0 text-gray-400" aria-hidden />
                <dt className="sr-only">Issue date</dt>
                <dd>Issued {formatCredentialDate(issueDate)}</dd>
              </div>
            )}
            {supervisorName && (
              <div className="flex items-center gap-1.5">
                <UserRound size={15} className="shrink-0 text-gray-400" aria-hidden />
                <dt className="text-gray-500">Supervisor</dt>
                <dd>{supervisorName}</dd>
              </div>
            )}
          </dl>
        </div>

        {hasPreview && (
          <a
            href={`${documentBaseUrl}/certificate?download=1`}
            className="mt-7 block overflow-hidden rounded-xl border border-gray-200 shadow-sm transition-shadow hover:shadow-md"
            title="Download the certificate PDF"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${documentBaseUrl}/certificate-preview`}
              alt={`Certificate for ${data.fullName}`}
              className="h-auto w-full bg-gray-50"
            />
          </a>
        )}

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {hasCertificatePdf && (
            <a href={`${documentBaseUrl}/certificate?download=1`} className={ACTION_BUTTON}>
              <Download size={15} aria-hidden /> Certificate PDF
            </a>
          )}
          {hasLetterPdf && (
            <a href={`${documentBaseUrl}/letter?download=1`} className={ACTION_BUTTON}>
              <Download size={15} aria-hidden /> Recommendation letter PDF
            </a>
          )}
          <ShareButton className={ACTION_BUTTON} />
        </div>
      </section>

      {skills.length > 0 && (
        <Card title="Skills demonstrated" icon={<Sparkles size={16} aria-hidden />}>
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill, i) => (
              <li
                key={skill}
                className={`rounded-full px-3 py-1 text-[13px] font-medium ring-1 ring-inset ${SKILL_CHIP_COLORS[i % SKILL_CHIP_COLORS.length]}`}
              >
                {skill}
              </li>
            ))}
          </ul>
        </Card>
      )}

      {(projects.length > 0 || responsibilities.length > 0) && (
        <Card title="Projects & responsibilities" icon={<FileText size={16} aria-hidden />}>
          <div className="space-y-5">
            {projects.length > 0 && <BulletList title="Projects" items={projects} />}
            {responsibilities.length > 0 && (
              <BulletList title="Responsibilities" items={responsibilities} />
            )}
          </div>
        </Card>
      )}

      {recommendations.map((r) => (
        <Card key={r.heading} title={r.heading} icon={<Quote size={16} aria-hidden />}>
          <p className="whitespace-pre-wrap text-[14px] leading-relaxed text-gray-800">{r.text}</p>
          <p className="mt-3 text-[13px] font-medium text-gray-500">
            {r.byline.filter(Boolean).join(" · ") || "Olyxee (Pty) Ltd"}
          </p>
        </Card>
      ))}
    </div>
  );
}

function Card({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[24px] border border-gray-200/70 bg-white p-6 shadow-[0_8px_28px_rgba(0,0,0,0.04)]">
      <div className="mb-3 flex items-center gap-2 text-gray-500">
        {icon}
        <h2 className="text-[13px] font-semibold uppercase tracking-wide">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function BulletList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="mb-1.5 text-[12px] font-semibold uppercase tracking-wide text-gray-500">{title}</h3>
      <ul className="list-disc space-y-1.5 pl-5 text-[14.5px] leading-relaxed text-gray-800 marker:text-gray-400">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function StatusCard({
  tone,
  title,
  body,
}: {
  tone: "revoked" | "neutral" | "warning";
  title: string;
  body: string;
}) {
  const styles = {
    revoked: { mark: "×", accent: "#b85c50", label: "Record invalidated" },
    neutral: { mark: "—", accent: "#d4ad71", label: "Registry lookup" },
    warning: { mark: "!", accent: "#d4ad71", label: "Service notice" },
  }[tone];

  return (
    <section className="animate-[verify-reveal_700ms_ease-out_both] rounded-[30px] border border-gray-200/70 bg-white px-6 py-12 shadow-[0_16px_50px_rgba(0,0,0,0.07)] sm:px-12">
      <div className="max-w-xl">
        <div className="mb-10 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em]" style={{ color: styles.accent }}>
          <span className="grid h-8 w-8 place-items-center border" style={{ borderColor: styles.accent }}>
            {styles.mark}
          </span>
          {styles.label}
        </div>
        <h1 className="text-3xl font-medium tracking-[-0.04em] text-[#172123] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-md text-base leading-7 text-[#6b716c]">{body}</p>
        <Link
          href="/"
          className="mt-10 inline-flex border-b border-[#b68b50] pb-1 text-sm font-semibold text-[#172123] transition-colors hover:text-[#81623a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b68b50] focus-visible:ring-offset-4 focus-visible:ring-offset-white"
        >
          Back to Olyxee
        </Link>
      </div>
    </section>
  );
}
