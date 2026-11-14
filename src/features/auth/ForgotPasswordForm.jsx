'use client';

import { Form, Formik } from 'formik';
import * as Yup from 'yup';
import TextInput from '@/components/input/TextInput';
import { useState, useMemo } from 'react';
import toast from 'react-hot-toast';
import { useLanguage } from '@/context/LanguageContext';

import axios from '@/services/api/axiosClient';

export default function ForgotPasswordForm({ onBack }) {
  const [isLoading, setIsLoading] = useState(false);
  const { locale, t } = useLanguage();
  const isUa = locale === 'ua';

  const forgotPasswordSchema = useMemo(
    () =>
      Yup.object().shape({
        email: Yup.string()
          .email(isUa ? 'Некоректна електронна пошта' : 'Invalid email')
          .required(isUa ? 'Обов’язкове поле' : 'Required'),
      }),
    [isUa]
  );

  const handleSubmit = async (values, actions) => {
    setIsLoading(true);
    try {
      await axios.post('v1/auth/password/forgot', { email: values.email });
      toast.success(
        isUa
          ? 'Лист для відновлення пароля надіслано на вашу пошту.'
          : 'Password reset instructions have been sent to your email.'
      );
      actions.resetForm();
    } catch (e) {
      toast.error(
        e?.response?.data?.message ||
          (isUa ? 'Сталася помилка. Спробуйте ще раз.' : 'An error occurred. Please try again.')
      );
    } finally {
      setIsLoading(false);
      actions.setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-[540px] mx-auto font-dm py-2 min-h-[420px] lg:min-h-[560px]">
      <h1 className="flex justify-center font-dm font-medium text-[32px] sm:text-[36px] lg:text-[48px] leading-[1.2] lg:leading-[56px] text-[#104c9a] mb-6 text-center">
        {t('resetPasswordTitle') || (isUa ? 'Відновлення пароля' : 'Password recovery')}
      </h1>
      <p className="text-[16px] sm:text-[18px] leading-[26px] sm:leading-[28px] text-[#595d62] mb-6">
        {t('resetPasswordSub') ||
          (isUa
            ? 'Введіть вашу електронну пошту, і ми надішлемо інструкції для скидання пароля.'
            : "Enter your email address and we'll send you instructions to reset your password.")}
      </p>
      <Formik
        validationSchema={forgotPasswordSchema}
        initialValues={{ email: '' }}
        onSubmit={handleSubmit}
      >
        {({ values }) => {
          const isFilled = Boolean(values.email);
          return (
            <Form className="flex flex-col text-black gap-5">
              <TextInput
                name="email"
                label={t('emailLabel') || (isUa ? 'Електронна пошта' : 'Email')}
                placeholder={t('emailPlaceholder') || (isUa ? 'Введіть електронну пошту' : 'Enter Email')}
              />

              <button
                type="submit"
                disabled={isLoading}
                className={`w-full h-[48px] font-bold rounded-[8px] px-[16px] py-[12px] text-[16px] leading-[24px] text-white transition-all border-none cursor-pointer flex items-center justify-center ${
                  isFilled
                    ? 'bg-gradient-to-t from-[#071739] via-[#3e5b7e] to-[#4b99ff] hover:brightness-110'
                    : 'bg-[#787e86] hover:bg-[#104c9a]'
                }`}
              >
                {isLoading ? (t('sendingText') || (isUa ? 'Надсилання...' : 'Sending...')) : (isUa ? 'Далі' : 'Next')}
              </button>

              <p className="text-[16px] leading-[24px] text-[#595d62] mt-2">
                {isUa
                  ? 'Ми надішлемо інструкції для скидання пароля на вашу електронну пошту.'
                  : 'We will send instructions for resetting your password to your email.'}
              </p>

              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="text-left text-[16px] text-[#2080c0] underline hover:text-[#104c9a] cursor-pointer bg-transparent border-none mt-1 p-0"
                >
                  {t('backToLoginBtn') || (isUa ? 'Повернутися до входу' : 'Back to Log in')}
                </button>
              )}
            </Form>
          );
        }}
      </Formik>
    </div>
  );
}
