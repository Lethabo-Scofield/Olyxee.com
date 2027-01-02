"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { PublicationByline, PublicationFooter, PublicationHeader } from "@/components/publication";

export default function AutomationStory() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <div className="grain" />
      <Header />

      <main className="pt-24 sm:pt-28 pb-16 sm:pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">

          <div className="mb-4">
            <PublicationHeader category="Perspectives" title="A supplier process that understands its own rules" date="2026-03" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative aspect-[16/9] rounded-xl overflow-hidden bg-neutral-100 mb-4"
          >
            <Image
              src="/images/stories/automation.png"
              alt="Distributed team celebrating a launch together at the desk"
              fill
              priority
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
            />
          </motion.div>
          <div className="mb-5"><PublicationByline>Multi-entity operations company</PublicationByline></div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="prose prose-neutral prose-lg max-w-none prose-headings:font-medium prose-headings:tracking-tight prose-h2:text-2xl sm:prose-h2:text-[1.75rem] prose-h2:mt-9 prose-h2:mb-3 prose-p:my-4 prose-p:leading-[1.6] prose-p:text-neutral-700 prose-li:text-neutral-700 prose-li:leading-relaxed prose-strong:text-neutral-900 prose-blockquote:border-0 prose-blockquote:pl-0 prose-blockquote:my-6 prose-blockquote:not-italic prose-blockquote:text-xl prose-blockquote:text-neutral-800 prose-blockquote:leading-snug"
          >
            <p className="not-prose text-xl sm:text-[1.375rem] font-normal leading-relaxed text-neutral-900 mb-7">
              Supplier onboarding required coordination across procurement, finance, compliance, legal and operational systems, with rules that changed by supplier type, risk and contract conditions. In this customer engagement, Orgni was used to map the organization and its workflow rules before automation work began.
            </p>

            <h2>A fragmented operation</h2>
            <p>
              Every new supplier started the same way: a procurement manager chasing forms, a compliance team waiting on documents, an IT team waiting on both before provisioning access. The rules were real but scattered - some in policy documents, some in legal&apos;s inbox, many in the heads of whoever had onboarded a similar supplier before.
            </p>
            <p>
              Average onboarding took three to four weeks - not because anything was complicated, but because every handoff was manual, every team had its own queue, and no system understood why a given step was required for a given supplier.
            </p>

            <h2>Building the organisational model</h2>
            <p>
              We built the onboarding process on <strong>Orgni</strong>, but the starting point was not a workflow diagram. It was connecting the organisation behind the workflow into one operational model:
            </p>
            <ul>
              <li><strong>Roles.</strong> Who in procurement, finance, compliance, legal and IT is responsible at each step.</li>
              <li><strong>Policies and rules.</strong> Which requirements apply by supplier type, risk level and contract conditions.</li>
              <li><strong>Evidence and approvals.</strong> Which documents count, who signs off, and what has already been collected.</li>
              <li><strong>System states and exceptions.</strong> Where each supplier stands, and how unusual cases were handled before.</li>
            </ul>

            <h2>What became possible</h2>
            <p>
              With the requirements mapped, the workflow supported intake, verification checks, approval routing and IT provisioning. Unusual cases could be routed to the appropriate people with their context; the work was logged so teams could follow the process.
            </p>
            <p>
              People only show up to make decisions - and when they do, the context for the decision is already assembled.
            </p>

            <h2>The numbers</h2>
            <div className="not-prose my-10 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10 border-y border-neutral-200 py-10">
              <div>
                <p className="font-serif text-4xl sm:text-[2.5rem] text-neutral-900 leading-none mb-3 tracking-tight">3 wks → 3 days</p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">Average onboarding time</p>
              </div>
              <div>
                <p className="font-serif text-4xl sm:text-[2.5rem] text-neutral-900 leading-none mb-3 tracking-tight">0</p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">Manual handoffs between teams</p>
              </div>
              <div>
                <p className="font-serif text-4xl sm:text-[2.5rem] text-neutral-900 leading-none mb-3 tracking-tight">50%+</p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">Coordination overhead removed</p>
              </div>
            </div>

            <h2>Applying the mapped process</h2>
            <p>
              In this case, onboarding time fell from three to four weeks to days. Compliance sign-off rates improved too, as documents were collected and reviewed systematically rather than chased over email. Unusual cases could be handled with the mapped requirements and the relevant people involved.
            </p>
            <p>
              The mapped process was also reused for contractor onboarding, a parallel process with similar friction. This customer work offers a practical example of how representing organizational rules can support process changes.
            </p>

            <blockquote>
              "It used to feel like herding cats. Now the whole thing just moves on its own. People approve when they need to approve, and everything else happens automatically."
              <cite>- Head of Procurement, operations company</cite>
            </blockquote>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-16 pt-10 border-t border-neutral-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          >
            <div>
              <p className="text-sm font-semibold text-neutral-900 mb-1">Have a workflow that needs automating?</p>
              <p className="text-sm text-neutral-500 font-normal">Let's map it out and scope a pilot together.</p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-neutral-900 text-white rounded-full text-sm font-medium hover:bg-black transition-colors whitespace-nowrap"
            >
              Start a conversation <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </motion.div>
        </div>
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <PublicationFooter path="/stories/automation" title="A supplier process that understands its own rules" related={[{ href: "/stories", title: "Olyxee stories" }]} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
