'use client';

import React from 'react';
import SellerSignUpForm from '@/features/auth/seller-signup-form/SellerSignUpForm';

export default function SellerRegisterPage() {
  return (
    <div className="bg-[#f8f9fb] min-h-[calc(100vh-112px)] py-8 lg:py-[40px] px-4 flex justify-center items-start">
      <SellerSignUpForm />
    </div>
  );
}
