import { lazy, Suspense } from "react";

const ProductModel3D = lazy(() => import("./ProductModel3D"));

/**
 * Lazy-loaded 3D viewer wrapper for better initial page load
 */
export default function LazyProductModel3D(props) {
  return (
    <Suspense
      fallback={
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-10 h-10 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <ProductModel3D {...props} />
    </Suspense>
  );
}
