import { Link } from "wouter";
import PageHeader from "@/components/PageHeader";
import { usePageMeta } from "@/lib/usePageMeta";

export default function NotFound() {
  usePageMeta("Page not found", "This page does not exist.");

  return (
    <>
      <PageHeader title="Page not found" label="Error 404">
        The link may be out of date, or the address may have a typo.
      </PageHeader>
      <div className="shell flex flex-wrap gap-3 pb-20">
        <Link href="/" className="btn btn-primary">
          Go to the home page
        </Link>
        <Link href="/products" className="btn btn-secondary">
          View our products
        </Link>
      </div>
    </>
  );
}
