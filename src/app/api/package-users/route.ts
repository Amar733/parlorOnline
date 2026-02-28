import { NextResponse } from 'next/server';

const mockPackageUsers = [
  {
    _id: '64f1a2b3c4d5e6f7g8h9i0j1',
    name: 'John Doe',
    phone: '9876543210',
    email: 'john@example.com',
    address: '123 Main Street',
    pincode: '110001',
    city: 'Delhi',
    state: 'Delhi',
    status: 'Active'
  },
  {
    _id: '64f1a2b3c4d5e6f7g8h9i0j2',
    name: 'Jane Smith',
    phone: '9876543211',
    email: 'jane@example.com',
    address: '456 Oak Avenue',
    pincode: '400001',
    city: 'Mumbai',
    state: 'Maharashtra',
    status: 'Active'
  }
];

export async function GET() {
  return NextResponse.json(mockPackageUsers);
}