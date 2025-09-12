'use client';

import Link from 'next/link';
import { useCart } from '@/hooks/useCart';
import { CartIcon } from './CartIcon';

export function Header() {
  const { itemCount } = useCart();

  return (
    <header className="bg-green-600 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
              <span className="text-green-800 font-bold text-xl">S</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-yellow-100">Salgados</h1>
              <p className="text-sm text-green-200 -mt-1">Delivery</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              href="/" 
              className="hover:text-yellow-200 transition-colors font-medium"
            >
              Início
            </Link>
            <Link 
              href="/produtos" 
              className="hover:text-yellow-200 transition-colors font-medium"
            >
              Produtos
            </Link>
            <Link 
              href="/carrinho" 
              className="hover:text-yellow-200 transition-colors font-medium"
            >
              Carrinho
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <CartIcon />
            {itemCount > 0 && (
              <span className="bg-yellow-400 text-green-800 px-2 py-1 rounded-full text-sm font-semibold">
                {itemCount}
              </span>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="md:hidden mt-4 flex justify-center space-x-6">
          <Link 
            href="/" 
            className="hover:text-yellow-200 transition-colors font-medium text-sm"
          >
            Início
          </Link>
          <Link 
            href="/produtos" 
            className="hover:text-yellow-200 transition-colors font-medium text-sm"
          >
            Produtos
          </Link>
          <Link 
            href="/carrinho" 
            className="hover:text-yellow-200 transition-colors font-medium text-sm"
          >
            Carrinho
          </Link>
        </nav>
      </div>
    </header>
  );
}