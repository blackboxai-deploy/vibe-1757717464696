'use client';

import { Header } from '@/components/Header';
import { CartSidebar } from '@/components/CartSidebar';
import { ProductGrid } from '@/components/ProductGrid';
import { products } from '@/data/products';

export default function ProdutosPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <CartSidebar />
      
      {/* Page Header */}
      <section className="bg-green-600 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Nosso Cardápio
          </h1>
          <p className="text-xl text-green-100">
            Escolha entre mais de {products.length} deliciosos salgados
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <ProductGrid products={products} />
        </div>
      </section>
    </div>
  );
}