import type { GetStaticPaths, GetStaticProps } from "next";
import Header from "../../components/header";
import Footer from "../../components/footer";
import SEO from "../../components/SEO";
import { FreighticsQuotationApi, OrgniFinance, productDocuments } from "../../components/product-documents";

type ProductDocument = (typeof productDocuments)[number];

export const getStaticPaths: GetStaticPaths = () => ({
  paths: productDocuments.map(({ slug }) => ({ params: { topic: slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<{ document: ProductDocument }> = ({ params }) => {
  const document = productDocuments.find(({ slug }) => slug === params?.topic);
  return document ? { props: { document } } : { notFound: true };
};

export default function ProductDocumentation({ document }: { document: ProductDocument }) {
  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <SEO title={document.title} description={document.description} path={"/docs/" + document.slug} />
      <Header />
      <main className="editorial-shell pb-20 pt-28 sm:pb-28 sm:pt-36">
        <article className="mx-auto max-w-3xl">
          <h1 className="mb-8 text-4xl font-medium leading-none tracking-tight sm:text-5xl">{document.title}</h1>
          {document.slug === "freightics-quotation-api" ? <FreighticsQuotationApi /> : <OrgniFinance />}
        </article>
      </main>
      <Footer />
    </div>
  );
}
