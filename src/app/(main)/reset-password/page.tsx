'use client';

import { Suspense, useState, useMemo, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Form, Formik, FormikHelpers } from 'formik';
import * as Yup from 'yup';
import TextInput from '@/components/input/TextInput';
import HideIcon from '@/components/icons/HideIcon';
import ShowIcon from '@/components/icons/ShowIcon';
import toast from 'react-hot-toast';
import { useLanguage } from '@/context/LanguageContext';
import axiosClient from '@/services/api/axiosClient';
import Home from '../page';
import Modal from '@/components/modal/Modal';

type RecoveryStep = 'code' | 'password' | 'success';

interface ResetPasswordValues {
  password: string;
  confirmPassword: string;
}

function ResetPasswordForm() {
  const { t, locale } = useLanguage();
  const isEn = locale === 'en';
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams?.get('token') || '';

  const [step, setStep] = useState<RecoveryStep>(token ? 'password' : 'code');
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (token) {
      setStep((prev) => (prev === 'success' ? 'success' : 'password'));
    }
  }, [token]);

  const resetPasswordSchema = useMemo(() => {
    return Yup.object().shape({
      password: Yup.string()
        .min(6, t('passwordReqMin') || (isEn ? 'Password must be at least 6 characters long' : 'Пароль має містити щонайменше 6 символів'))
        .max(50, t('passwordReqMax') || (isEn ? 'Password cannot exceed 50 characters' : 'Пароль не може перевищувати 50 символів'))
        .matches(/[a-z]/, t('passwordReqLower') || (isEn ? 'Password must contain at least one lowercase letter' : 'Пароль має містити щонайменше одну малу літеру'))
        .matches(/[A-Z]/, t('passwordReqUpper') || (isEn ? 'Password must contain at least one uppercase letter' : 'Пароль має містити щонайменше одну велику літеру'))
        .matches(/[0-9]/, t('passwordReqNumber') || (isEn ? 'Password must contain at least one number' : 'Пароль має містити щонайменше одну цифру'))
        .matches(/[^a-zA-Z0-9]/, t('passwordReqSpecial') || (isEn ? 'Password must contain at least one special character' : 'Пароль має містити щонайменше один спеціальний символ'))
        .required(t('passwordReqRequired') || (isEn ? 'Required' : 'Обов’язкове поле')),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref('password')], t('passwordReqMatch') || (isEn ? 'Passwords must match' : 'Паролі повинні збігатися'))
        .required(t('confirmPasswordRequired') || (isEn ? 'Please confirm your password' : 'Підтвердіть пароль')),
    });
  }, [t, isEn]);

  const handleCodeNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) {
      setCodeError(isEn ? 'Please enter the recovery code' : 'Введіть код відновлення');
      return;
    }
    setCodeError('');
    setStep('password');
  };

  const handleSubmit = async (
    values: ResetPasswordValues,
    actions: FormikHelpers<ResetPasswordValues>
  ) => {
    setIsLoading(true);
    try {
      await axiosClient.post('v1/auth/password/change', {
        oldPassword: code.trim() || token || '',
        newPassword: values.password,
        confirmPassword: values.confirmPassword,
      });
      toast.success(
        isEn ? 'Password successfully changed!' : 'Пароль успішно змінено!'
      );
      setStep('success');
    } catch (err: unknown) {
      const apiMessage =
        typeof err === 'object' &&
        err !== null &&
        'response' in err &&
        typeof (err as { response?: { data?: { message?: unknown } } }).response?.data?.message === 'string'
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
          : undefined;
      toast.error(
        apiMessage ||
          (isEn
            ? 'Invalid or expired recovery code. Please try again.'
            : 'Невірний або прострочений код відновлення. Спробуйте ще раз.')
      );
    } finally {
      setIsLoading(false);
      actions.setSubmitting(false);
    }
  };

  if (step === 'success') {
    return (
      <div className="w-full max-w-[540px] mx-auto py-10 px-4 font-dm text-center">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#e8f1ff] flex items-center justify-center">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#104c9a"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h1 className="text-[32px] md:text-[42px] leading-[1.2] font-normal text-[#104c9a] mb-4">
          {isEn ? 'Password successfully changed!' : 'Пароль успішно змінено!'}
        </h1>

        <p className="text-[16px] leading-[1.5] text-[#071739] mb-8">
          {isEn
            ? 'Now you can log in to your account using your new password.'
            : 'Тепер ви можете увійти до облікового запису з новим паролем.'}
        </p>

        <button
          type="button"
          onClick={() => router.push('/login')}
          className="w-full h-[52px] rounded-[8px] bg-gradient-to-b from-[#4b99ff] to-[#071739] text-white text-[16px] font-normal hover:brightness-110 active:scale-[0.99] transition-all border-none cursor-pointer flex items-center justify-center"
        >
          {isEn ? 'Log in' : 'Увійти'}
        </button>
      </div>
    );
  }

  if (step === 'code') {
    const isCodeFilled = code.trim().length > 0;

    return (
      <div className="w-full max-w-[540px] mx-auto py-8 px-4 font-dm">
        <h1 className="text-[32px] md:text-[48px] leading-[1.2] font-normal text-[#104c9a] text-center mb-4">
          {isEn ? 'Password recovery' : 'Відновлення паролю'}
        </h1>

        <p className="text-[16px] leading-[1.5] text-[#595d62] text-center mb-6">
          {isEn
            ? 'A verification code or recovery link has been sent to your email. Enter the code below to continue.'
            : 'Код підтвердження або посилання для відновлення надіслано на вашу електронну пошту. Введіть код нижче, щоб продовжити.'}
        </p>

        <form onSubmit={handleCodeNext} className="flex flex-col gap-5 text-black">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="recovery-code"
              className="block font-dm font-normal text-[16px] leading-[24px] text-[#071739]"
            >
              {isEn ? 'Verification code' : 'Код підтвердження'}
            </label>
            <input
              id="recovery-code"
              type="text"
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                if (codeError) setCodeError('');
              }}
              placeholder={isEn ? 'Enter code from email' : 'Введіть код із листа'}
              className="w-full h-[48px] rounded-[8px] border border-[#071739] px-4 font-dm text-[16px] text-[#104c9a] bg-white placeholder:text-[#787e86] outline-none focus:border-[#4b43ad] focus:shadow-[0px_0px_0px_4px_rgba(78,70,180,0.2)] transition"
            />
            {codeError && (
              <p className="px-[12px] text-[12px] text-red-600 font-dm leading-[16px]">
                {codeError}
              </p>
            )}
          </div>

          <button
            type="submit"
            className={`w-full h-[52px] rounded-[8px] text-white text-[16px] font-normal transition-all border-none cursor-pointer flex items-center justify-center ${
              isCodeFilled
                ? 'bg-gradient-to-b from-[#4b99ff] to-[#071739] hover:brightness-110'
                : 'bg-[#787e86] hover:brightness-105'
            }`}
          >
            {isEn ? 'Next' : 'Далі'}
          </button>

          <button
            type="button"
            onClick={() => {
              setCodeError('');
              setStep('password');
            }}
            className="text-center text-[14px] text-[#2080c0] underline hover:text-[#104c9a] bg-transparent border-none cursor-pointer p-0 mt-1"
          >
            {isEn
              ? 'Already have a new password form? Skip to password'
              : 'Вже маєте форму нового паролю? Перейти до паролю'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[540px] mx-auto py-8 px-4 font-dm">
      <h1 className="text-[32px] md:text-[48px] leading-[1.2] font-normal text-[#104c9a] text-center mb-6">
        {isEn ? 'Password recovery' : 'Відновлення паролю'}
      </h1>

      <Formik<ResetPasswordValues>
        validationSchema={resetPasswordSchema}
        initialValues={{ password: '', confirmPassword: '' }}
        onSubmit={handleSubmit}
      >
        {({ values }) => {
          const isFilled = Boolean(values.password && values.confirmPassword);

          return (
            <Form className="flex flex-col text-black gap-5">
              <TextInput
                name="password"
                label={isEn ? 'New password' : 'Новий пароль'}
                placeholder={isEn ? 'Enter new password' : 'Введіть новий пароль'}
                type="password"
                showPasswordToggle
                showPassword={showPassword}
                togglePasswordVisibility={() => setShowPassword((prev) => !prev)}
                icon={showPassword ? <HideIcon /> : <ShowIcon />}
                supportingText={
                  isEn
                    ? '6+ chars, uppercase, lowercase, number, special symbol'
                    : '6+ символів, велика та мала літери, цифра, спецсимвол'
                }
              />

              <TextInput
                name="confirmPassword"
                label={isEn ? 'Repeat new password' : 'Повторіть новий пароль'}
                placeholder={isEn ? 'Repeat new password' : 'Повторіть новий пароль'}
                type="password"
                showPasswordToggle
                showPassword={showConfirmPassword}
                togglePasswordVisibility={() =>
                  setShowConfirmPassword((prev) => !prev)
                }
                icon={showConfirmPassword ? <HideIcon /> : <ShowIcon />}
              />

              <button
                type="submit"
                disabled={isLoading}
                className={`w-full h-[52px] rounded-[8px] text-white text-[16px] font-normal transition-all border-none flex items-center justify-center mt-1 ${
                  isFilled
                    ? 'bg-gradient-to-b from-[#4b99ff] to-[#071739] hover:brightness-110'
                    : 'bg-[#787e86] hover:brightness-105'
                } ${isLoading ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                {isLoading
                  ? isEn
                    ? 'Updating...'
                    : 'Оновлення...'
                  : isEn
                    ? 'Confirm'
                    : 'Підтвердити'}
              </button>

              {!token && (
                <button
                  type="button"
                  onClick={() => setStep('code')}
                  className="text-center text-[14px] text-[#787e86] underline hover:text-[#104c9a] bg-transparent border-none cursor-pointer p-0"
                >
                  {isEn ? 'Back to verification code' : 'Повернутися до коду підтвердження'}
                </button>
              )}
            </Form>
          );
        }}
      </Formik>
    </div>
  );
}

export default function ResetPasswordPage() {
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <>
      <Home />
      <Modal isOpen={true} onClose={() => router.push('/')}>
        <Suspense
          fallback={
            <div className="text-center p-6 text-gray-500">
              {t('loadingText') || 'Завантаження...'}
            </div>
          }
        >
          <ResetPasswordForm />
        </Suspense>
      </Modal>
    </>
  );
}
