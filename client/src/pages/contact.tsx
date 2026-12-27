import { Link } from "wouter";
import PageHeader from "@/components/PageHeader";
import { usePageMeta } from "@/lib/usePageMeta";

export default function Contact() {
  usePageMeta(
    "Contact",
    "Hadron Electronics has closed and no longer takes enquiries or orders.",
  );

  return (
    <>
      <PageHeader title="Hadron has closed">
        The company no longer takes enquiries or orders. This site is kept
        online as a portfolio project.
      </PageHeader>
      <div className="shell pb-20">
        <Link href="/products" className="btn btn-secondary">
          View the boards
        </Link>
      </div>
    </>
  );
}
