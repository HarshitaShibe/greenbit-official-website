import AmbientField from "./AmbientField";
import ProductsIntro from "./ProductsIntro";
import ProductShowcase from "./ProductShowcase";

import ProductsCTA from "./ProductsCTA";
import ConnectWithUs from "./ConnectWithUs"
import { COLOR } from "./system";
import { PRODUCTS } from "../../../data/products";

export default function Products() {
  return (
    <section id="products" className="relative isolate scroll-mt-24 overflow-hidden" style={{ background: COLOR.bg, color: COLOR.text }}>
      <AmbientField />
      <div className="relative z-10">
        <ProductsIntro />
        {PRODUCTS.map((p, i) => (
          <div key={p.slug} id={`product-${p.slug}`} className="scroll-mt-24">
            <ProductShowcase product={p} position={i} />
          </div>
        ))}

        <ConnectWithUs />
        <ProductsCTA />
      </div>
    </section>
  );
}