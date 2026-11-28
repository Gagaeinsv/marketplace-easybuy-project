'use client';

import { Form, Formik, Field } from 'formik';
import * as Yup from 'yup';
import HideIcon from '@/components/icons/HideIcon.tsx';
import ShowIcon from '@/components/icons/ShowIcon.tsx';
import { useState, useMemo } from 'react';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { login } from '@/store/auth/operations';
import TextInput from '@/components/input/TextInput';
import SignInSocials from '@/features/auth/sign-in/SignInSocials';
import { useLanguage } from '@/context/LanguageContext';

const SignInForm = ({ onToggleMode = undefined }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { locale, t } = useLanguage();
  const isUa = locale === 'ua';
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorState, setErrorState] = useState(false);

  const loginSchema = useMemo(() => {
    return Yup.object().shape({
      email: Yup.string()
        .email(isUa ? 'Некоректний email' : 'Invalid email')
        .required(t('passwordReqRequired') || (isUa ? 'Обов’язкове поле' : 'Required')),
      password: Yup.string()
        .min(6, t('passwordReqMin') || (isUa ? 'Пароль має бути не менше 6 символів' : 'Password must be at least 6 characters'))
        .max(50, t('passwordReqMax') || (isUa ? 'Пароль не може перевищувати 50 символів' : 'Password cannot exceed 50 characters'))
        .required(t('passwordReqRequired') || (isUa ? 'Обов’язкове поле' : 'Required')),
    });
  }, [t, isUa]);

  const handleSubmit = async (values, actions) => {
    setIsLoading(true);
    try {
      const result = await dispatch(login(values));

      if (result.meta.requestStatus === 'fulfilled') {
        toast.success(t('loginSuccess') || 'Вхід успішний');
        router.push('/');
      } else {
        toast.error(t('loginFailed') || 'Невірний email або пароль');
        setErrorState(true);

        setTimeout(() => {
          setErrorState(false);
        }, 3000);
      }
    } catch (error) {
      toast.error(t('loginError') || 'Сталася помилка під час входу');
      setErrorState(true);
      setTimeout(() => {
        setErrorState(false);
      }, 3000);
    } finally {
      setIsLoading(false);
      actions.setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-[540px] mx-auto font-dm py-2">
      <h1 className="flex justify-center font-medium text-[40px] lg:text-[48px] leading-[56px] text-[#104c9a] mb-[28px]">
        {t('logInTitle') || 'Log in'}
      </h1>
      <Formik
        validationSchema={loginSchema}
        initialValues={{ email: '', password: '', rememberMe: false }}
        onSubmit={handleSubmit}
      >
        {({ values }) => {
          const isFilled = Boolean(values.email && values.password);
          return (
            <Form className="flex flex-col text-black gap-[16px]">
              <TextInput
                name="email"
                label={t('emailLabel') || 'Email'}
                placeholder={t('emailPlaceholder') || 'Enter Email'}
              />

              <TextInput
                name="password"
                label={t('passwordLabel') || 'Password'}
                placeholder={t('passwordPlaceholder') || 'Enter Password'}
                type="password"
                showPasswordToggle
                showPassword={showPassword}
                togglePasswordVisibility={() => setShowPassword((prev) => !prev)}
                icon={showPassword ? <HideIcon /> : <ShowIcon />}
              />

              <div className="flex items-center justify-between mt-1">
                <label className="flex items-center gap-[8px] cursor-pointer">
                  <Field
                    type="checkbox"
                    name="rememberMe"
                    id="rememberMe"
                    className="w-[16px] h-[16px] rounded-[4px] border-[1.5px] border-[#787e86] accent-[#4e46b4] cursor-pointer"
                  />
                  <span className="text-[14px] leading-[24px] text-[#787e86] font-normal">
                    {t('rememberMe') || 'Remember me'}
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={`
                  w-full h-[48px] px-[16px] py-[12px] font-bold rounded-[8px] text-[16px] leading-[24px] text-white transition-all duration-300 mt-1
                  ${
                    errorState
                      ? 'bg-red-600'
                      : isFilled
                        ? 'bg-gradient-to-t from-[#071739] via-[#3e5b7e] to-[#4b99ff] hover:brightness-110'
                        : 'bg-[#787e86] hover:bg-[#104c9a]'
                  }
                  ${isLoading ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}
                  border-none
                `}
              >
                {isLoading ? (t('loadingText') || (isUa ? 'Завантаження...' : 'Loading...')) : (t('logInAction') || (isUa ? 'Увійти' : 'Log In'))}
              </button>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[16px] mt-1">
                <Link
                  href="/reset-password"
                  className="text-[#787e86] underline hover:text-[#104c9a]"
                >
                  {t('forgotPassword') || 'Forgot password?'}
                </Link>

                <div className="flex items-center gap-[12px]">
                  <span className="text-[#787e86]">{isUa ? (t('dontHaveAccount') || 'Немає акаунту?') : "Don't have an account?"}</span>
                  {onToggleMode ? (
                    <button
                      type="button"
                      onClick={onToggleMode}
                      className="text-[#2080c0] underline hover:text-[#104c9a] bg-transparent border-none cursor-pointer p-0 text-[16px]"
                    >
                      {t('signUpAction') || 'Sign up'}
                    </button>
                  ) : (
                    <Link href="/register/buyer" className="text-[#2080c0] underline hover:text-[#104c9a]">
                      {t('signUpAction') || 'Sign up'}
                    </Link>
                  )}
                </div>
              </div>

              <SignInSocials />
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

export default SignInForm;
