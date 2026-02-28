import { NextResponse } from 'next/server';

const mockSubscriptions = [
  {
    _id: '64f1a2b3c4d5e6f7g8h9i0j3',
    userId: '64f1a2b3c4d5e6f7g8h9i0j1',
    pricingId: '64f1a2b3c4d5e6f7g8h9i0j2',
    packageName: 'Doc Plus',
    price: 16999,
    paymentId: 'pay_123456789',
    paymentStatus: 'Paid',
    planType: 'yearly',
    status: 'Active',
    createdAt: '2024-01-15T10:30:00Z'
  },
  {
    _id: '64f1a2b3c4d5e6f7g8h9i0j4',
    userId: '64f1a2b3c4d5e6f7g8h9i0j2',
    pricingId: '64f1a2b3c4d5e6f7g8h9i0j5',
    packageName: 'Basic Plan',
    price: 9999,
    paymentId: 'pay_987654321',
    paymentStatus: 'Paid',
    planType: 'monthly',
    status: 'Active',
    createdAt: '2024-01-20T14:15:00Z'
  }
];

export async function GET() {
  return NextResponse.json(mockSubscriptions);
}