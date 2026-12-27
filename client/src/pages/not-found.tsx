import { Link } from "wouter";
import PageHeader from "@/components/PageHeader";
import { usePageMeta } from "@/lib/usePageMeta";

export default function NotFound() {
  usePageMeta("Page not found", "This page does not exist.");

  return (
    <>
      <PageHeader title="Page not found">
        The link may be out of date, or the address may have a typo.
      </PageHeader>
      <div className="shell pb-20">
        <Link href="/" className="btn btn-secondary">
          Go to the home page
        </Link>
      </div>
    </>
  );
}
