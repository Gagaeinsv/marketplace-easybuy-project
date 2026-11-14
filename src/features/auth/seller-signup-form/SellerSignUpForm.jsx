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
import Link from 'next/link';

const sellerRegistrationSchema = Yup.object().shape({
  storeName: Yup.string()
    .min(2, 'Назва магазину має містити принаймні 2 символи')
    .required('Обов’язкове поле'),
  email: Yup.string().email('Некоректний email').required('Обов’язкове поле'),
  number: Yup.string()
    .matches(/^\+\d{9,15}$/, 'Введіть номер у міжнародному форматі (напр. +380505222222)')
    .required('Обов’язкове поле'),
  password: Yup.string()
    .min(6, 'Пароль має бути не менше 6 символів')
    .required('Обов’язкове поле'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Паролі не збігаються')
    .required('Обов’язкове поле'),
  agreement: Yup.boolean().oneOf([true], 'Потрібно прийняти Угоду користувача').required('Обов’язково'),
  privacy: Yup.boolean().oneOf([true], 'Потрібно прийняти Політику конфіденційності').required('Обов’язково'),
});

export default function SellerSignUpForm() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorState, setErrorState] = useState(false);

  const handleSubmit = async (values, actions) => {
    setIsLoading(true);
    try {
      const { agreement, privacy, confirmPassword, storeName, ...registrationData } = values;
      const result = await dispatch(register({
        ...registrationData,
        role: 'SELLER',
        storeName,
      }));

      if (register.fulfilled.match(result)) {
        if (typeof window !== 'undefined' && values.email) {
          sessionStorage.setItem('registeredEmail', values.email);
        }
        toast.success('Реєстрацію продавця успішно відправлено! Перевірте пошту.');
        router.push('/check-email');
      } else {
        const errorMessage = typeof result.payload === 'string' ? result.payload : 'Помилка реєстрації продавця.';
        toast.error(errorMessage);
        setErrorState(true);
        setTimeout(() => setErrorState(false), 3000);
      }
    } catch (error) {
      toast.error('Сталася помилка під час реєстрації');
      setErrorState(true);
      setTimeout(() => setErrorState(false), 3000);
    } finally {
      setIsLoading(false);
      actions.resetForm();
    }
  };

  return (
    <div className="relative w-full max-w-[826px] mx-auto bg-white rounded-[24px] shadow-[0px_4px_16px_0px_rgba(132,132,132,0.25)] px-5 sm:px-12 lg:px-[144px] pt-[32px] pb-[48px] font-dm">
      <Link
        href="/"
        aria-label="Close"
        className="absolute top-[28px] right-[28px] w-[32px] h-[32px] flex items-center justify-center rounded-full text-[#104c9a] hover:bg-gray-100 transition-colors"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </Link>

      {/* Title matching Figma frame 1781:15125 */}
      <h1 className="text-[32px] md:text-[48px] leading-[56px] tracking-[-1px] font-normal font-dm text-center text-[#104c9a] mb-[24px]">
        Seller Registration
      </h1>

      <Formik
        validationSchema={sellerRegistrationSchema}
        initialValues={{
          storeName: '',
          email: '',
          number: '',
          password: '',
          confirmPassword: '',
          agreement: false,
          privacy: false,
        }}
        onSubmit={handleSubmit}
      >
        {({ values }) => {
          const isFilled = Boolean(
            values.storeName &&
              values.email &&
              values.number &&
              values.password &&
              values.confirmPassword &&
              values.agreement &&
              values.privacy
          );
          return (
            <Form className="flex flex-col text-black gap-[12px] w-full max-w-[538px] mx-auto">
              {/* Field 1: Store Name */}
              <TextInput
                name="storeName"
                label="Store Name"
                placeholder="Enter"
                supportingText={
                  <ul className="list-disc ms-[18px] space-y-0.5 text-[#999ca0] text-[12px] leading-[16px]">
                    <li>You can specify the legal name of the store. For example, &quot;FOP Ivanov&quot;, &quot;TOV Iceberg&quot;;</li>
                    <li>You cannot include links to third-party sites in the title;</li>
                    <li>You can&apos;t specify a nickname on Instagram;</li>
                    <li>You cannot specify a phone number;</li>
                    <li>You cannot indicate the name of a trademark if you do not own the rights to it.</li>
                  </ul>
                }
              />

              {/* Field 2: Email */}
              <TextInput
                name="email"
                label="Email"
                placeholder="Enter Email"
              />

              {/* Field 3: Phone Number */}
              <TextInput
                name="number"
                label="Phone Number"
                placeholder="Enter Phone Number"
              />

              {/* Field 4: Password */}
              <TextInput
                name="password"
                label="Password"
                placeholder="Enter Password"
                type="password"
                showPasswordToggle
                showPassword={showPassword}
                togglePasswordVisibility={() => setShowPassword((prev) => !prev)}
                icon={showPassword ? <HideIcon /> : <ShowIcon />}
              />

              {/* Field 5: Repeat Password */}
              <TextInput
                name="confirmPassword"
                label="Repeat Password"
                placeholder="Repeat Password"
                type="password"
                showPasswordToggle
                showPassword={showConfirmPassword}
                togglePasswordVisibility={() => setShowConfirmPassword((prev) => !prev)}
                icon={showConfirmPassword ? <HideIcon /> : <ShowIcon />}
              />

              {/* Checkboxes matching Figma frame 1781:15125 */}
              <div className="flex flex-col gap-[12px] my-2 text-[14px] leading-[24px] text-black">
                <label className="flex items-center gap-[8px] cursor-pointer">
                  <Field
                    type="checkbox"
                    name="agreement"
                    className="w-[16px] h-[16px] rounded-[4px] border-[1.5px] border-[#595d62] accent-[#4e46b4] cursor-pointer"
                  />
                  <span>User Agreement</span>
                </label>
                <ErrorMessage name="agreement" component="span" className="text-red-500 text-[12px] leading-tight" />

                <label className="flex items-center gap-[8px] cursor-pointer">
                  <Field
                    type="checkbox"
                    name="privacy"
                    className="w-[16px] h-[16px] rounded-[4px] border-[1.5px] border-[#595d62] accent-[#4e46b4] cursor-pointer"
                  />
                  <span>Privacy Policy</span>
                </label>
                <ErrorMessage name="privacy" component="span" className="text-red-500 text-[12px] leading-tight" />
              </div>

              {/* Action Button matching Figma [ Next ] */}
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full h-[52px] px-[24px] py-[14px] font-medium text-[16px] rounded-[8px] text-white transition-all duration-300 border-none mt-1 ${
                  errorState
                    ? 'bg-red-600'
                    : isFilled
                      ? 'bg-gradient-to-t from-[#071739] via-[#3e5b7e] to-[#4b99ff] hover:brightness-110'
                      : 'bg-[#787e86] hover:bg-[#104c9a]'
                } ${isLoading ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                {isLoading ? 'Loading...' : 'Next'}
              </button>

              {/* Bottom Link matching Figma "Already have an account? Log in" */}
              <div className="flex items-center justify-end gap-[12px] text-[16px] mt-2">
                <span className="text-[#08034b]">Already have an account?</span>
                <Link href="/login" className="text-[#2080c0] underline hover:text-[#104c9a]">
                  Log in
                </Link>
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
}
