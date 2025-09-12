'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Header } from '@/components/Header';
import { CartSidebar } from '@/components/CartSidebar';
import { ProductGrid } from '@/components/ProductGrid';
import { products } from '@/data/products';

export default function HomePage() {
  // Featured products (first 4 products)
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <CartSidebar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Os Melhores <span className="text-yellow-300">Salgados</span> da Cidade
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-green-100">
              Coxinhas, pastéis, esfihas e muito mais! Delivery rápido e sabor incomparável.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/produtos"
                className="bg-yellow-400 hover:bg-yellow-500 text-green-800 px-8 py-4 rounded-lg text-lg font-bold transition-colors inline-block"
              >
                Ver Cardápio Completo
              </Link>
              <Link
                href="#featured"
                className="bg-transparent border-2 border-white hover:bg-white hover:text-green-800 text-white px-8 py-4 rounded-lg text-lg font-bold transition-colors inline-block"
              >
                Produtos em Destaque
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="relative h-64 md:h-96 bg-gray-200 overflow-hidden">
        <Image
          src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/24c0a7c0-4854-49d8-a636-b231cac87788.png"
          alt="Mesa com diversos salgados brasileiros dourados e apetitosos"
          fill
          className="object-cover"
          sizes="100vw"
          priority
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/7ae3eaf8-df9a-44ec-9af8-8ed8f714ed42.png';
          }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Por que escolher nossos salgados?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Qualidade, sabor e tradição em cada mordida
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-green-600 rounded-full"></div>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Ingredientes Frescos</h3>
              <p className="text-gray-600">
                Utilizamos apenas ingredientes frescos e de alta qualidade em todos os nossos produtos
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-yellow-500 rounded-full"></div>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Delivery Rápido</h3>
              <p className="text-gray-600">
                Entregamos seus salgados quentinhos em até 30 minutos na sua região
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-full"></div>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Receitas Tradicionais</h3>
              <p className="text-gray-600">
                Seguimos receitas tradicionais passadas de geração em geração
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="featured" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Produtos em Destaque
            </h2>
            <p className="text-lg text-gray-600">
              Os mais pedidos pelos nossos clientes
            </p>
          </div>
          
          <ProductGrid products={featuredProducts} showFilter={false} />
          
          <div className="text-center mt-12">
            <Link
              href="/produtos"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors inline-block"
            >
              Ver Todos os Produtos
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-green-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Pronto para fazer seu pedido?
          </h2>
          <p className="text-xl mb-8 text-green-100">
            Escolha seus salgados favoritos e receba quentinho em casa!
          </p>
          <Link
            href="/produtos"
            className="bg-yellow-400 hover:bg-yellow-500 text-green-800 px-8 py-4 rounded-lg text-lg font-bold transition-colors inline-block"
          >
            Fazer Pedido Agora
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Salgados Delivery</h3>
              <p className="text-gray-400">
                Os melhores salgados da cidade, entregues com carinho na sua casa.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contato</h4>
              <p className="text-gray-400 mb-2">📞 (11) 99999-9999</p>
              <p className="text-gray-400 mb-2">📧 contato@salgadosdelivery.com</p>
              <p className="text-gray-400">🕒 Seg-Dom: 8h às 22h</p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Links</h4>
              <div className="space-y-2">
                <Link href="/" className="block text-gray-400 hover:text-white transition-colors">
                  Início
                </Link>
                <Link href="/produtos" className="block text-gray-400 hover:text-white transition-colors">
                  Produtos
                </Link>
                <Link href="/carrinho" className="block text-gray-400 hover:text-white transition-colors">
                  Carrinho
                </Link>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 Salgados Delivery. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}