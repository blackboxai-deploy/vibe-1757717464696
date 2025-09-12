'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { CartSidebar } from '@/components/CartSidebar';
import { Order } from '@/types';

export default function PedidoConfirmadoPage() {
  const router = useRouter();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [orderId, setOrderId] = useState<string>('');

  useEffect(() => {
    // Only run on client side
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const id = urlParams.get('orderId');
      
      if (!id) {
        router.push('/');
        return;
      }

      setOrderId(id);

      // In a real app, you would fetch the order from your API
      // For now, we'll create a mock order
      const mockOrder: Order = {
        id,
        customer: {
          name: 'Cliente',
          phone: '(11) 99999-9999',
          email: 'cliente@email.com',
          address: {
            street: 'Rua das Flores',
            number: '123',
            complement: '',
            neighborhood: 'Centro',
            city: 'São Paulo',
            zipCode: '01234-567'
          }
        },
        items: [],
        total: 0,
        deliveryMethod: 'delivery',
        paymentMethod: 'pix',
        status: 'confirmed',
        createdAt: new Date()
      };

      setOrder(mockOrder);
      setLoading(false);
    }
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <CartSidebar />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Carregando...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <CartSidebar />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <p className="text-gray-600">Pedido não encontrado</p>
            <Link
              href="/produtos"
              className="inline-block mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Fazer Novo Pedido
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <CartSidebar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Success Message */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center mb-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <h1 className="text-3xl font-bold text-gray-800 mb-4">Pedido Confirmado!</h1>
            <p className="text-lg text-gray-600 mb-2">
              Obrigado por escolher nossos salgados!
            </p>
            <p className="text-gray-500 mb-6">
              Número do pedido: <span className="font-semibold">{orderId}</span>
            </p>
            
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <p className="text-green-800 font-semibold mb-2">Status: Pedido Confirmado</p>
              <p className="text-green-700 text-sm">
                {order.deliveryMethod === 'delivery' 
                  ? 'Seus salgados serão entregues em aproximadamente 30-45 minutos'
                  : 'Seus salgados estarão prontos para retirada em 20-30 minutos'
                }
              </p>
            </div>
          </div>

          {/* Order Details */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Detalhes do Pedido</h2>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Cliente</h3>
                  <p className="text-gray-600">{order.customer.name}</p>
                  <p className="text-gray-600">{order.customer.phone}</p>
                  {order.customer.email && (
                    <p className="text-gray-600">{order.customer.email}</p>
                  )}
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Entrega</h3>
                  <p className="text-gray-600 capitalize">
                    {order.deliveryMethod === 'delivery' ? 'Delivery' : 'Retirada na loja'}
                  </p>
                  {order.deliveryMethod === 'delivery' && (
                    <div className="text-gray-600 text-sm mt-1">
                      <p>{order.customer.address.street}, {order.customer.address.number}</p>
                      {order.customer.address.complement && (
                        <p>{order.customer.address.complement}</p>
                      )}
                      <p>{order.customer.address.neighborhood} - {order.customer.address.city}</p>
                      <p>CEP: {order.customer.address.zipCode}</p>
                    </div>
                  )}
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">Pagamento</h3>
                <p className="text-gray-600 capitalize">
                  {order.paymentMethod === 'pix' && 'PIX'}
                  {order.paymentMethod === 'card' && 'Cartão na entrega'}
                  {order.paymentMethod === 'cash' && 'Dinheiro na entrega'}
                </p>
                
                {order.paymentMethod === 'pix' && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-3">
                    <p className="text-blue-800 font-semibold mb-2">
                      Instruções para pagamento via PIX
                    </p>
                    <p className="text-blue-700 text-sm mb-2">
                      Utilize o QR Code ou chave PIX abaixo para finalizar o pagamento:
                    </p>
                    <div className="bg-white p-4 rounded border text-center">
                      <p className="text-sm text-gray-600 mb-2">Chave PIX (E-mail):</p>
                      <p className="font-mono text-lg">pagamento@salgadosdelivery.com</p>
                    </div>
                    <p className="text-blue-600 text-xs mt-2">
                      * O pedido será confirmado após a confirmação do pagamento
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/produtos"
              className="flex-1 bg-green-600 hover:bg-green-700 text-white text-center py-3 rounded-lg font-semibold transition-colors"
            >
              Fazer Novo Pedido
            </Link>
            <Link
              href="/"
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 text-center py-3 rounded-lg font-semibold transition-colors"
            >
              Voltar ao Início
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}