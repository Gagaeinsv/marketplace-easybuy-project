'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import axios, { setAuthHeader } from '@/services/api/axiosClient';
import { useAppDispatch } from '@/store/hooks';
import { setAccessToken } from '@/store/auth/slice';
import toast from 'react-hot-toast';
import Home from '../page';
import Modal from '@/components/modal/Modal';

function maskEmail(email: string): string {
  if (!email || !email.includes('@')) return 'buyer******mail.com';
  const [local, domain] = email.split('@');
  const visibleStart = local.slice(0, Math.min(5, Math.max(2, local.length - 1)));
  const visibleEnd = domain.length > 4 ? domain.slice(-8) : domain;
  return `${visibleStart}******${visibleEnd}`;
}

export default function CheckEmailPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [code, setCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [maskedEmail, setMaskedEmail] = useState('buyer******mail.com');

  useEffect(() => {
    const saved = sessionStorage.getItem('registeredEmail');
    if (saved) {
      setMaskedEmail(maskEmail(saved));
    }
  }, []);

  const handleConfirmCode = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = code.trim();
    if (!trimmed) return;
    setIsSubmitting(true);
    try {
      const res = await axios.post('v1/auth/confirm', {
        code: trimmed,
        token: trimmed,
      });
      const accessToken = res.data?.token || res.data?.accessToken;
      const refreshToken = res.data?.refreshToken;
      if (accessToken) {
        localStorage.setItem('accessToken', accessToken);
        setAuthHeader(accessToken);
        dispatch(setAccessToken(accessToken));
      }
      if (refreshToken) {
        localStorage.setItem('refreshToken', refreshToken);
      }
      toast.success('Пошту успішно підтверджено!');
      router.push(accessToken ? '/' : '/login');
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Невірний або прострочений код підтвердження');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Home />
      <Modal isOpen={true} onClose={() => router.push('/')}>
        <div className="w-full max-w-[540px] mx-auto min-h-[420px] lg:min-h-[620px] flex flex-col items-center font-dm pt-2">
          <h1 className="font-medium text-[36px] lg:text-[48px] leading-[56px] text-[#104c9a] text-center mb-[32px]">
            {t('checkEmailTitle') || 'Confirm your email'}
          </h1>

          <p className="w-full font-normal text-[18px] leading-[28px] text-[#595d62] mb-8">
            {t('checkEmailDesc') ||
              `To confirm authorization, confirm your email. We have sent you an email to the specified email address ${maskedEmail}`}
          </p>

          <form onSubmit={handleConfirmCode} className="w-full flex flex-col gap-3 mt-4">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Введіть 9-значний код/токен з листа (якщо є)"
              className="w-full h-[48px] px-[12px] py-[12px] border border-[#e2e2e2] rounded-[8px] text-[16px] text-[#104c9a] placeholder:text-[#787e86] focus:outline-none focus:border-[#4b43ad]"
            />
            {code.trim() && (
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-[48px] px-[16px] py-[12px] bg-gradient-to-t from-[#071739] via-[#3e5b7e] to-[#4b99ff] text-white font-bold rounded-[8px] hover:brightness-110 transition-all text-[16px] cursor-pointer border-none"
              >
                {isSubmitting ? 'Перевірка...' : 'Підтвердити'}
              </button>
            )}
          </form>
        </div>
      </Modal>
    </>
  );
}
