'use client';

import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import { useState } from 'react';
import HideIcon from '@/components/icons/HideIcon.tsx';
import ShowIcon from '@/components/icons/ShowIcon.tsx';
import { useDispatch } from 'react-redux';
import { register } from '@/store/auth/operations';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import TextInput from '@/components/input/TextInput';
import SignInSocials from '@/features/auth/sign-in/SignInSocials';
import { useLanguage } from '@/context/LanguageContext';
import Link from 'next/link';

const registrationSchema = Yup.object().shape({
  email: Yup.string().email('Некоректна електронна пошта').required('Обов’язкове поле'),
  number: Yup.string()
    .matches(/^\+\d{9,15}$/, 'Введіть номер у міжнародному форматі (+380...)')
    .required('Обов’язкове поле'),
  password: Yup.string()
    .min(6, 'Пароль має бути не менше 6 символів')
    .max(50, 'Пароль не може перевищувати 50 символів')
    .required('Обов’язкове поле'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Паролі не збігаються')
    .required('Підтвердіть пароль'),
  agreement: Yup.boolean().oneOf([true], 'Потрібно прийняти Угоду користувача').required('Обов’язково'),
  privacy: Yup.boolean().oneOf([true], 'Потрібно прийняти Політику конфіденційності').required('Обов’язково'),
});

const SignUpForm = ({ role = 'CUSTOMER', onToggleMode }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorState, setErrorState] = useState(false);
  const { t } = useLanguage();

  const handleSubmit = async (values, actions) => {
    setIsLoading(true);
    try {
      const { agreement, privacy, ...registrationData } = values;
      const result = await dispatch(register({ ...registrationData, role }));

      if (register.fulfilled.match(result)) {
        if (typeof window !== 'undefined' && values.email) {
          sessionStorage.setItem('registeredEmail', values.email);
        }
        toast.success('Лист із підтвердженням надіслано на вашу пошту!');
        router.push('/check-email');
      } else {
        const errorMessage = typeof result.payload === 'string' ? result.payload : (t('registrationFailed') || 'Помилка реєстрації.');
        toast.error(errorMessage);
        setErrorState(true);

        setTimeout(() => {
          setErrorState(false);
        }, 3000);
      }
    } catch (error) {
      toast.error(t('registrationError') || 'Сталася помилка під час реєстрації');
      setErrorState(true);

      setTimeout(() => {
        setErrorState(false);
      }, 3000);
    } finally {
      setIsLoading(false);
      actions.resetForm();
    }
  };

  return (
    <div className="w-full max-w-[540px] mx-auto font-dm py-2">
      <h1 className="flex justify-center font-medium text-[40px] lg:text-[48px] leading-[56px] text-[#104c9a] mb-[24px]">
        {t('signUpTitle') || 'Sign up'}
      </h1>
      <Formik
        validationSchema={registrationSchema}
        initialValues={{
          email: '',
          number: '',
          password: '',
          confirmPassword: '',
          agreement: false,
          privacy: false,
          role: role,
        }}
        onSubmit={handleSubmit}
      >
        {({ values }) => {
          const isFilled = Boolean(
            values.email &&
              values.number &&
              values.password &&
              values.confirmPassword &&
              values.agreement &&
              values.privacy
          );
          return (
            <Form className="flex flex-col text-black gap-[12px]">
              <TextInput
                name="email"
                label={t('emailLabel') || 'Email'}
                placeholder={t('emailPlaceholder') || 'Enter Email'}
              />

              <TextInput
                name="number"
                label={t('phoneNumberLabel') || 'Phone Number'}
                placeholder={t('phoneNumberPlaceholder') || '+38'}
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
                supportingText="The password must contain at least 8 characters, uppercase and lowercase letters."
              />

              <TextInput
                name="confirmPassword"
                label={t('confirmPasswordLabel') || 'Repeat Password'}
                placeholder={t('confirmPasswordPlaceholder') || 'Repeat Password'}
                type="password"
                showPasswordToggle
                showPassword={showConfirmPassword}
                togglePasswordVisibility={() => setShowConfirmPassword((prev) => !prev)}
                icon={showConfirmPassword ? <HideIcon /> : <ShowIcon />}
              />

              <div className="flex flex-col gap-[8px] my-1 text-[14px] leading-[24px] text-black">
                <label className="flex items-center gap-[8px] cursor-pointer">
                  <Field
                    type="checkbox"
                    name="agreement"
                    className="w-[16px] h-[16px] rounded-[4px] border-[1.5px] border-[#595d62] accent-[#4e46b4] cursor-pointer"
                  />
                  <span>{t('userAgreementLink') || 'User Agreement'}</span>
                </label>
                <ErrorMessage name="agreement" component="span" className="text-red-500 text-[12px] leading-tight" />

                <label className="flex items-center gap-[8px] cursor-pointer">
                  <Field
                    type="checkbox"
                    name="privacy"
                    className="w-[16px] h-[16px] rounded-[4px] border-[1.5px] border-[#595d62] accent-[#4e46b4] cursor-pointer"
                  />
                  <span>{t('privacyPolicyLink') || 'Privacy Policy'}</span>
                </label>
                <ErrorMessage name="privacy" component="span" className="text-red-500 text-[12px] leading-tight" />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={`w-full h-[48px] px-[16px] py-[12px] font-bold rounded-[8px] text-white text-[16px] leading-[24px] transition-all duration-300 mt-1 border-none ${
                  errorState
                    ? 'bg-red-600'
                    : isFilled
                      ? 'bg-gradient-to-t from-[#071739] via-[#3e5b7e] to-[#4b99ff] hover:brightness-110'
                      : 'bg-[#787e86] hover:bg-[#104c9a]'
                } ${isLoading ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                {isLoading ? (t('loadingText') || 'Loading...') : (t('confirmBtn') || 'Next')}
              </button>

              <div className="flex items-center justify-end gap-[12px] text-[16px] mt-1">
                <span className="text-[#08034b]">{t('alreadyHaveAccount') || 'Already have an account?'}</span>
                {onToggleMode ? (
                  <button
                    type="button"
                    onClick={onToggleMode}
                    className="text-[#2080c0] underline hover:text-[#104c9a] bg-transparent border-none cursor-pointer p-0 text-[16px]"
                  >
                    {t('logInAction') || 'Log in'}
                  </button>
                ) : (
                  <Link href="/login" className="text-[#2080c0] underline hover:text-[#104c9a]">
                    {t('logInAction') || 'Log in'}
                  </Link>
                )}
              </div>

              <SignInSocials />
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

export default SignUpForm;
