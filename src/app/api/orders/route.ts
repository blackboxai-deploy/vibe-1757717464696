import { NextRequest, NextResponse } from 'next/server';
import { Order, Customer, CartItem } from '@/types';

interface OrderRequest {
  customer: Customer;
  items: CartItem[];
  total: number;
  deliveryMethod: 'delivery' | 'pickup';
  paymentMethod: 'cash' | 'card' | 'pix';
  status: 'pending';
}

export async function POST(request: NextRequest) {
  try {
    const body: OrderRequest = await request.json();
    
    // Validate required fields
    if (!body.customer || !body.items || body.items.length === 0) {
      return NextResponse.json(
        { error: 'Dados do pedido incompletos' },
        { status: 400 }
      );
    }

    // Validate customer data
    const { customer, deliveryMethod } = body;
    if (!customer.name || !customer.phone) {
      return NextResponse.json(
        { error: 'Nome e telefone são obrigatórios' },
        { status: 400 }
      );
    }

    // Validate address for delivery
    if (deliveryMethod === 'delivery') {
      const { address } = customer;
      if (!address.street || !address.number || !address.neighborhood || !address.city || !address.zipCode) {
        return NextResponse.json(
          { error: 'Endereço completo é obrigatório para delivery' },
          { status: 400 }
        );
      }
    }

    // Generate order ID
    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;

    // Create order object
    const order: Order = {
      id: orderId,
      customer: body.customer,
      items: body.items,
      total: body.total,
      deliveryMethod: body.deliveryMethod,
      paymentMethod: body.paymentMethod,
      status: 'confirmed',
      createdAt: new Date()
    };

    // In a real application, you would:
    // 1. Save the order to a database
    // 2. Send confirmation emails/SMS
    // 3. Integrate with payment systems
    // 4. Notify the kitchen/preparation team
    // 5. Set up order tracking

    // Mock processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Return success response
    return NextResponse.json({
      success: true,
      order,
      message: 'Pedido criado com sucesso'
    });

  } catch (error) {
    console.error('Erro ao processar pedido:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  // This would be used to fetch orders for admin panel or order tracking
  const searchParams = request.nextUrl.searchParams;
  const orderId = searchParams.get('orderId');

  if (orderId) {
    // In a real app, fetch order from database
    return NextResponse.json({
      message: 'Order retrieval endpoint - implement with database'
    });
  }

  return NextResponse.json({
    message: 'Orders API endpoint ready'
  });
}