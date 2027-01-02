export const productDocuments = [
  {
    slug: "freightics-quotation-api",
    title: "Freightics API: Quotation Infrastructure",
    thumbnail: "/images/gradient-yellow-green.webp",
    description: "How the planned Freightics API connects existing quotation forms to a Freightics workspace.",
  },
  {
    slug: "orgni-finance",
    title: "Orgni: Intelligent Computing for Finance",
    thumbnail: "/images/gradient-pastel.webp",
    description: "How Orgni is designed to reason, compute and verify results across financial operations.",
  },
] as const;

const quotationSteps = [
  ["Business website", "A customer completes a quotation request form."],
  ["Freightics API", "The API receives and validates the information, then routes it to the right business workspace."],
  ["Freightics workspace", "Freightics creates a pre-populated quotation draft."],
  ["Business reviews and adds pricing", "The business confirms the details, enters its pricing and sends the quotation."],
  ["Customer receives the quotation", "The customer can accept, decline or request changes."],
];

const financeSteps = [
  ["Financial objective", "Reconcile accounts, investigate discrepancies or prepare financial reports."],
  ["Orgni Intelligent Computing Engine", "Reasoning, knowledge formation, computation and adaptive learning."],
  ["Execution and verification", "Resolve dependencies, perform computations and validate results."],
  ["Financial outcome", "Verified results with traceable evidence."],
];

const quotationComparison = [
  ["Receive enquiries through email", "Receive structured quotation requests"],
  ["Manually capture customer information", "Automatically populate customer details"],
  ["Prepare quotations from scratch", "Review pre-populated quotations"],
  ["Manually track customer responses", "Centralised quotation management"],
  ["Repeated administrative work", "More time for revenue-generating activities"],
];

function Workflow({ steps }: { steps: string[][] }) {
  return (
    <ol className="mt-5 list-decimal space-y-3 pl-6">
      {steps.map(([title, detail]) => (
        <li key={title}><strong>{title}</strong> <span className="block text-neutral-600">{detail}</span></li>
      ))}
    </ol>
  );
}

export function FreighticsQuotationApi() {
  return (
    <div className="space-y-9 text-base leading-relaxed text-neutral-700">
      <p className="rounded-sm bg-neutral-50 px-4 py-3 text-sm text-neutral-600">
        This page describes the intended API in its completed state. It does not confirm that the API is already deployed.
      </p>
      <div className="space-y-4">
        <p>The Freightics API enables businesses to integrate their existing websites, applications and customer enquiry forms directly with Freightics, automating the collection and processing of quotation requests.</p>
        <p>Instead of receiving enquiries through emails and manually transferring customer information into quotation documents, businesses receive structured, pre-populated quotation drafts directly within their Freightics workspace.</p>
      </div>
      <section aria-labelledby="quotation-workflow">
        <h2 id="quotation-workflow" className="text-xl font-medium text-neutral-950">How it works</h2>
        <Workflow steps={quotationSteps} />
      </section>
      <section aria-labelledby="quotation-integration" className="space-y-4">
        <h2 id="quotation-integration" className="text-xl font-medium text-neutral-950">Business integration</h2>
        <p>Each business receives a unique integration identifier associated with its Freightics workspace. Developers connect their existing quotation forms to the API without having to rebuild their websites or change the customer experience.</p>
        <p>When a customer submits a request, Freightics automatically populates the relevant fields:</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>Customer and company information</li>
          <li>Contact and billing details</li>
          <li>Requested services</li>
          <li>Shipment and cargo information</li>
          <li>Supporting documents and additional requirements</li>
        </ul>
        <p>The business only needs to review the information, enter its pricing and send the quotation.</p>
      </section>
      <section aria-labelledby="quotation-value" className="space-y-4">
        <h2 id="quotation-value" className="text-xl font-medium text-neutral-950">Business value</h2>
        <table className="w-full table-fixed border-collapse text-left text-sm">
          <thead className="bg-neutral-100 text-neutral-950">
            <tr><th scope="col" className="p-3 font-medium">Traditional process</th><th scope="col" className="p-3 font-medium">With Freightics API</th></tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {quotationComparison.map(([before, after]) => (
              <tr key={before}><td className="p-3 align-top">{before}</td><td className="p-3 align-top">{after}</td></tr>
            ))}
          </tbody>
        </table>
        <p>The infrastructure operates through deterministic data processing rather than AI agents, making the quotation workflow predictable and auditable.</p>
        <p className="font-medium text-neutral-950">Freightics API allows businesses to move from customer enquiry to commercial proposal without the administrative work in between.</p>
      </section>
    </div>
  );
}

export function OrgniFinance() {
  return (
    <div className="space-y-9 text-base leading-relaxed text-neutral-700">
      <p className="rounded-sm bg-neutral-50 px-4 py-3 text-sm text-neutral-600">
        This page describes Orgni’s intended architecture, including autonomous knowledge formation, adaptive execution and verifiable computation.
      </p>
      <div className="space-y-4">
        <p>Orgni is an intelligent computing system designed to accelerate the execution of financial operations. It combines reasoning, computation, organisational knowledge and adaptive learning to resolve the operational dependencies that slow finance teams down.</p>
        <p>Orgni is designed to interpret financial objectives, determine the necessary steps and execute them within established business rules.</p>
      </div>
      <section aria-labelledby="orgni-workflow">
        <h2 id="orgni-workflow" className="text-xl font-medium text-neutral-950">How it works</h2>
        <Workflow steps={financeSteps} />
      </section>
      <section aria-labelledby="orgni-capabilities" className="space-y-4">
        <h2 id="orgni-capabilities" className="text-xl font-medium text-neutral-950">What makes Orgni different</h2>
        <ul className="list-disc space-y-3 pl-6">
          <li><strong>Objective-driven computing:</strong> Interprets what needs to be achieved rather than relying exclusively on predefined workflows.</li>
          <li><strong>Autonomous knowledge formation:</strong> Develops organisational knowledge through continuous business activity.</li>
          <li><strong>Adaptive execution:</strong> Improves its problem-solving processes without requiring continuous model retraining.</li>
          <li><strong>Verifiable computation:</strong> Produces results that can be validated against financial rules and source records.</li>
          <li><strong>Controlled autonomy:</strong> Operates within organisational permissions, policies and approval requirements.</li>
        </ul>
      </section>
      <section aria-labelledby="orgni-value" className="space-y-4">
        <h2 id="orgni-value" className="text-xl font-medium text-neutral-950">Business value</h2>
        <p>Calculators transformed the speed of financial computation. Orgni aims to transform the speed at which financial work itself is performed.</p>
        <p>The objective is to expand finance teams’ computational and operational capabilities.</p>
        <p className="font-medium text-neutral-950">Orgni moves your finance team forward.</p>
      </section>
    </div>
  );
}
