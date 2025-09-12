'use client';

import { useState } from 'react';
import { Customer } from '@/types';

interface CheckoutFormProps {
  onSubmit: (customer: Customer, deliveryMethod: 'delivery' | 'pickup', paymentMethod: 'cash' | 'card' | 'pix') => void;
  isSubmitting?: boolean;
}

export function CheckoutForm({ onSubmit, isSubmitting = false }: CheckoutFormProps) {
  const [customer, setCustomer] = useState<Customer>({
    name: '',
    phone: '',
    email: '',
    address: {
      street: '',
      number: '',
      complement: '',
      neighborhood: '',
      city: '',
      zipCode: ''
    }
  });
  
  const [deliveryMethod, setDeliveryMethod] = useState<'delivery' | 'pickup'>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'pix'>('pix');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(customer, deliveryMethod, paymentMethod);
  };

  const updateCustomer = (field: string, value: string) => {
    setCustomer(prev => ({ ...prev, [field]: value }));
  };

  const updateAddress = (field: string, value: string) => {
    setCustomer(prev => ({
      ...prev,
      address: { ...prev.address, [field]: value }
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Personal Information */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Informações Pessoais</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Nome Completo *
            </label>
            <input
              type="text"
              id="name"
              required
              value={customer.name}
              onChange={(e) => updateCustomer('name', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="Seu nome completo"
            />
          </div>
          
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
              Telefone *
            </label>
            <input
              type="tel"
              id="phone"
              required
              value={customer.phone}
              onChange={(e) => updateCustomer('phone', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="(11) 99999-9999"
            />
          </div>
          
          <div className="md:col-span-2">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              E-mail
            </label>
            <input
              type="email"
              id="email"
              value={customer.email}
              onChange={(e) => updateCustomer('email', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="seu@email.com"
            />
          </div>
        </div>
      </div>

      {/* Delivery Method */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Método de Entrega</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className={`relative border-2 rounded-lg p-4 cursor-pointer transition-colors ${
            deliveryMethod === 'delivery' 
              ? 'border-green-500 bg-green-50' 
              : 'border-gray-200 hover:border-gray-300'
          }`}>
            <input
              type="radio"
              name="deliveryMethod"
              value="delivery"
              checked={deliveryMethod === 'delivery'}
              onChange={(e) => setDeliveryMethod(e.target.value as 'delivery')}
              className="sr-only"
            />
            <div className="flex items-center">
              <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
                deliveryMethod === 'delivery' ? 'border-green-500 bg-green-500' : 'border-gray-300'
              }`}>
                {deliveryMethod === 'delivery' && (
                  <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                )}
              </div>
              <div>
                <span className="font-semibold text-gray-800">Delivery</span>
                <p className="text-sm text-gray-600">Entregamos na sua casa</p>
                <p className="text-sm font-semibold text-green-600">Grátis</p>
              </div>
            </div>
          </label>
          
          <label className={`relative border-2 rounded-lg p-4 cursor-pointer transition-colors ${
            deliveryMethod === 'pickup' 
              ? 'border-green-500 bg-green-50' 
              : 'border-gray-200 hover:border-gray-300'
          }`}>
            <input
              type="radio"
              name="deliveryMethod"
              value="pickup"
              checked={deliveryMethod === 'pickup'}
              onChange={(e) => setDeliveryMethod(e.target.value as 'pickup')}
              className="sr-only"
            />
            <div className="flex items-center">
              <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
                deliveryMethod === 'pickup' ? 'border-green-500 bg-green-500' : 'border-gray-300'
              }`}>
                {deliveryMethod === 'pickup' && (
                  <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                )}
              </div>
              <div>
                <span className="font-semibold text-gray-800">Retirada</span>
                <p className="text-sm text-gray-600">Retire na loja</p>
                <p className="text-sm text-gray-500">Rua das Flores, 123</p>
              </div>
            </div>
          </label>
        </div>
      </div>

      {/* Address (only for delivery) */}
      {deliveryMethod === 'delivery' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Endereço de Entrega</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700 mb-2">
                CEP *
              </label>
              <input
                type="text"
                id="zipCode"
                required={deliveryMethod === 'delivery'}
                value={customer.address.zipCode}
                onChange={(e) => updateAddress('zipCode', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="00000-000"
              />
            </div>
            
            <div>
              <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                Cidade *
              </label>
              <input
                type="text"
                id="city"
                required={deliveryMethod === 'delivery'}
                value={customer.address.city}
                onChange={(e) => updateAddress('city', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="São Paulo"
              />
            </div>
            
            <div className="md:col-span-2">
              <label htmlFor="street" className="block text-sm font-medium text-gray-700 mb-2">
                Rua/Avenida *
              </label>
              <input
                type="text"
                id="street"
                required={deliveryMethod === 'delivery'}
                value={customer.address.street}
                onChange={(e) => updateAddress('street', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Nome da rua"
              />
            </div>
            
            <div>
              <label htmlFor="number" className="block text-sm font-medium text-gray-700 mb-2">
                Número *
              </label>
              <input
                type="text"
                id="number"
                required={deliveryMethod === 'delivery'}
                value={customer.address.number}
                onChange={(e) => updateAddress('number', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="123"
              />
            </div>
            
            <div>
              <label htmlFor="neighborhood" className="block text-sm font-medium text-gray-700 mb-2">
                Bairro *
              </label>
              <input
                type="text"
                id="neighborhood"
                required={deliveryMethod === 'delivery'}
                value={customer.address.neighborhood}
                onChange={(e) => updateAddress('neighborhood', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Centro"
              />
            </div>
            
            <div className="md:col-span-2">
              <label htmlFor="complement" className="block text-sm font-medium text-gray-700 mb-2">
                Complemento
              </label>
              <input
                type="text"
                id="complement"
                value={customer.address.complement}
                onChange={(e) => updateAddress('complement', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Apartamento, bloco, etc."
              />
            </div>
          </div>
        </div>
      )}

      {/* Payment Method */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Forma de Pagamento</h2>
        
        <div className="space-y-3">
          <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
            paymentMethod === 'pix' 
              ? 'border-green-500 bg-green-50' 
              : 'border-gray-200 hover:border-gray-300'
          }`}>
            <input
              type="radio"
              name="paymentMethod"
              value="pix"
              checked={paymentMethod === 'pix'}
              onChange={(e) => setPaymentMethod(e.target.value as 'pix')}
              className="sr-only"
            />
            <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
              paymentMethod === 'pix' ? 'border-green-500 bg-green-500' : 'border-gray-300'
            }`}>
              {paymentMethod === 'pix' && (
                <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
              )}
            </div>
            <div>
              <span className="font-semibold text-gray-800">PIX</span>
              <p className="text-sm text-gray-600">Pagamento instantâneo</p>
            </div>
          </label>
          
          <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
            paymentMethod === 'card' 
              ? 'border-green-500 bg-green-50' 
              : 'border-gray-200 hover:border-gray-300'
          }`}>
            <input
              type="radio"
              name="paymentMethod"
              value="card"
              checked={paymentMethod === 'card'}
              onChange={(e) => setPaymentMethod(e.target.value as 'card')}
              className="sr-only"
            />
            <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
              paymentMethod === 'card' ? 'border-green-500 bg-green-500' : 'border-gray-300'
            }`}>
              {paymentMethod === 'card' && (
                <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
              )}
            </div>
            <div>
              <span className="font-semibold text-gray-800">Cartão na Entrega</span>
              <p className="text-sm text-gray-600">Débito ou crédito</p>
            </div>
          </label>
          
          <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
            paymentMethod === 'cash' 
              ? 'border-green-500 bg-green-50' 
              : 'border-gray-200 hover:border-gray-300'
          }`}>
            <input
              type="radio"
              name="paymentMethod"
              value="cash"
              checked={paymentMethod === 'cash'}
              onChange={(e) => setPaymentMethod(e.target.value as 'cash')}
              className="sr-only"
            />
            <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
              paymentMethod === 'cash' ? 'border-green-500 bg-green-500' : 'border-gray-300'
            }`}>
              {paymentMethod === 'cash' && (
                <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
              )}
            </div>
            <div>
              <span className="font-semibold text-gray-800">Dinheiro</span>
              <p className="text-sm text-gray-600">Pagamento na entrega</p>
            </div>
          </label>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className={`w-full py-4 rounded-lg font-semibold text-lg transition-colors ${
          isSubmitting
            ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
            : 'bg-green-600 hover:bg-green-700 text-white'
        }`}
      >
        {isSubmitting ? 'Processando Pedido...' : 'Finalizar Pedido'}
      </button>
    </form>
  );
}