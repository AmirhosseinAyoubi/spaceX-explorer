import { Suspense } from "react";
import { CompareContent } from "@/components/compare/CompareContent";

export default function ComparePage() {
  return (
    <Suspense>
      <CompareContent />
    </Suspense>
  );
}
