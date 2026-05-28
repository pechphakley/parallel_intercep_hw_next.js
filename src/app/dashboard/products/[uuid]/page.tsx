import React from "react";
import { ProductType } from "@/lib/product-v2/product";
import { fetchDetail } from "../../@products/products/(..)products/[uuid]/page";
import ProductDetailComponent from "@/components/products/ProductDetailComponent";

interface DetailPageProps {
  params: Promise<{ uuid: string }>;
}

export default async function ItemDetailLoader({ params }: DetailPageProps) {
  // Resolve the incoming route parameters
  const resolvedParams = await params;
  
  // Pull the unique identifier and fetch target payload
  const productPayload: ProductType = await fetchDetail(resolvedParams.uuid);

  return (
    <div className="animate-fade-in">
      <ProductDetailComponent data={productPayload} />
    </div>
  );
}
