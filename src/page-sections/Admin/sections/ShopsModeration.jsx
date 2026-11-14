'use client';

import React, { useMemo, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import Modal from '@/components/modal/Modal';

const initialShops = [
  {
    id: 'ORG-2024-00157',
    name: 'Acme Co.',
    categoryUa: 'Електроніка та аксесуари',
    categoryEn: 'Electronics & Accessories',
    legalEntity: 'ТОВ "Акме Україна" / 43920194',
    edrpou: '43920194',
    registrationDate: '2024-05-14',
    owner: 'Олександр Коваленко',
    email: 'legal@acmeco.ua',
    phone: '+380 50 123 4567',
    address: 'вул. Хрещатик, 22, Київ, 01001',
    iban: 'UA21 3223 1300 0002 6007 2335 6600 1',
    status: 'PENDING',
    rejectionReason: '',
    descriptionUa:
      'Офіційний постачальник споживчої електроніки, розумних гаджетів та сертифікованих аксесуарів з гарантійним обслуговуванням по всій Україні.',
    descriptionEn:
      'Authorized distributor of consumer electronics, smart gadgets, and certified accessories with nationwide warranty support.',
    documents: [
      {
        id: 'doc-1',
        type: 'registration',
        titleUa: 'Свідоцтво про реєстрацію',
        titleEn: 'Registration Certificate',
        fileName: 'acme_registration_certificate.pdf',
        fileSize: '1.4 MB',
        uploadedAt: '2024-05-14',
        status: 'VERIFIED',
      },
      {
        id: 'doc-2',
        type: 'tax',
        titleUa: 'Витяг з податкового реєстру',
        titleEn: 'Tax Extract',
        fileName: 'acme_tax_extract_2024.pdf',
        fileSize: '860 KB',
        uploadedAt: '2024-05-14',
        status: 'PENDING',
      },
      {
        id: 'doc-3',
        type: 'identity',
        titleUa: 'Підтвердження особи власника',
        titleEn: 'Identity Verification',
        fileName: 'owner_id_verification.png',
        fileSize: '2.1 MB',
        uploadedAt: '2024-05-15',
        status: 'VERIFIED',
      },
    ],
  },
  {
    id: 'ORG-2024-00158',
    name: 'Urban Threads Studio',
    categoryUa: 'Одяг та взуття',
    categoryEn: 'Apparel & Footwear',
    legalEntity: 'ФОП Коваль Андрій Вікторович / 3214512948',
    edrpou: '3214512948',
    registrationDate: '2024-08-29',
    owner: 'Андрій Коваль',
    email: 'urbanthreads@example.com',
    phone: '+380 97 111 2233',
    address: 'вул. Антоновича, 48, Київ, 03150',
    iban: 'UA88 3052 9900 0002 6004 0192 8471 2',
    status: 'PENDING',
    rejectionReason: '',
    descriptionUa:
      'Український бренд стрітвір одягу з натуральних тканин та власного виробництва.',
    descriptionEn:
      'Ukrainian streetwear brand crafting apparel from natural fabrics in an in-house studio.',
    documents: [
      {
        id: 'doc-1',
        type: 'registration',
        titleUa: 'Свідоцтво про реєстрацію',
        titleEn: 'Registration Certificate',
        fileName: 'fop_koval_registration.pdf',
        fileSize: '980 KB',
        uploadedAt: '2024-08-29',
        status: 'VERIFIED',
      },
      {
        id: 'doc-2',
        type: 'tax',
        titleUa: 'Витяг з податкового реєстру',
        titleEn: 'Tax Extract',
        fileName: 'fop_koval_tax_extract.pdf',
        fileSize: '720 KB',
        uploadedAt: '2024-08-29',
        status: 'PENDING',
      },
      {
        id: 'doc-3',
        type: 'identity',
        titleUa: 'Підтвердження особи власника',
        titleEn: 'Identity Verification',
        fileName: 'koval_passport_scan.jpg',
        fileSize: '1.8 MB',
        uploadedAt: '2024-08-29',
        status: 'PENDING',
      },
    ],
  },
  {
    id: 'ORG-2024-00159',
    name: 'TechZone Ukraine',
    categoryUa: 'Електроніка',
    categoryEn: 'Electronics',
    legalEntity: 'ТОВ "ТехЗон Україна" / 41928374',
    edrpou: '41928374',
    registrationDate: '2024-08-28',
    owner: 'Олена Мороз',
    email: 'techzone@example.com',
    phone: '+380 63 333 4455',
    address: 'просп. Науки, 14, Харків, 61000',
    iban: 'UA44 3510 0500 0002 6009 8741 2230 9',
    status: 'PENDING',
    rejectionReason: '',
    descriptionUa:
      'Гаджети, розумні годинники та аксесуари для смартфонів з офіційною гарантією.',
    descriptionEn:
      'Smartwatches, mobile accessories, and consumer gadgets backed by official warranty.',
    documents: [
      {
        id: 'doc-1',
        type: 'registration',
        titleUa: 'Свідоцтво про реєстрацію',
        titleEn: 'Registration Certificate',
        fileName: 'techzone_incorporation.pdf',
        fileSize: '1.2 MB',
        uploadedAt: '2024-08-28',
        status: 'VERIFIED',
      },
      {
        id: 'doc-2',
        type: 'tax',
        titleUa: 'Витяг з податкового реєстру',
        titleEn: 'Tax Extract',
        fileName: 'techzone_vat_extract.pdf',
        fileSize: '640 KB',
        uploadedAt: '2024-08-28',
        status: 'VERIFIED',
      },
      {
        id: 'doc-3',
        type: 'identity',
        titleUa: 'Підтвердження особи власника',
        titleEn: 'Identity Verification',
        fileName: 'moroz_id_card.pdf',
        fileSize: '1.5 MB',
        uploadedAt: '2024-08-28',
        status: 'PENDING',
      },
    ],
  },
  {
    id: 'ORG-2024-00141',
    name: 'EasySport Gear',
    categoryUa: 'Спорт та відпочинок',
    categoryEn: 'Sports & Outdoors',
    legalEntity: 'ТОВ "ІзіСпорт Гір" / 43920194',
    edrpou: '43920194',
    registrationDate: '2024-06-15',
    owner: 'Олександр Г.',
    email: 'easysport@example.com',
    phone: '+380 50 123 4567',
    address: 'вул. Саксаганського, 75, Київ, 01032',
    iban: 'UA19 3223 1300 0002 6001 1198 4500 3',
    status: 'ACTIVE',
    rejectionReason: '',
    descriptionUa:
      'Магазин спортивного інвентаря, термобілизни та аксесуарів для бігу.',
    descriptionEn:
      'Sporting goods store offering running gear, thermal wear, and outdoor accessories.',
    documents: [
      {
        id: 'doc-1',
        type: 'registration',
        titleUa: 'Свідоцтво про реєстрацію',
        titleEn: 'Registration Certificate',
        fileName: 'easysport_reg.pdf',
        fileSize: '1.1 MB',
        uploadedAt: '2024-06-15',
        status: 'VERIFIED',
      },
      {
        id: 'doc-2',
        type: 'tax',
        titleUa: 'Витяг з податкового реєстру',
        titleEn: 'Tax Extract',
        fileName: 'easysport_tax.pdf',
        fileSize: '540 KB',
        uploadedAt: '2024-06-15',
        status: 'VERIFIED',
      },
      {
        id: 'doc-3',
        type: 'identity',
        titleUa: 'Підтвердження особи власника',
        titleEn: 'Identity Verification',
        fileName: 'easysport_director_id.pdf',
        fileSize: '1.3 MB',
        uploadedAt: '2024-06-15',
        status: 'VERIFIED',
      },
    ],
  },
  {
    id: 'ORG-2024-00142',
    name: 'Nordic Style Kyiv',
    categoryUa: 'Одяг та взуття',
    categoryEn: 'Fashion & Footwear',
    legalEntity: 'ФОП Бондар Світлана Ігорівна / 3018492014',
    edrpou: '3018492014',
    registrationDate: '2024-07-20',
    owner: 'Світлана Бондар',
    email: 'nordic@example.com',
    phone: '+380 67 987 6543',
    address: 'вул. Ярославів Вал, 19, Київ, 01054',
    iban: 'UA75 3052 9900 0002 6008 4412 9011 4',
    status: 'ACTIVE',
    rejectionReason: '',
    descriptionUa:
      'Оригінальний скандинавський мінімалістичний одяг для щоденного гардеробу.',
    descriptionEn:
      'Minimalist Scandinavian everyday apparel curated for modern wardrobes.',
    documents: [
      {
        id: 'doc-1',
        type: 'registration',
        titleUa: 'Свідоцтво про реєстрацію',
        titleEn: 'Registration Certificate',
        fileName: 'nordic_reg_extract.pdf',
        fileSize: '890 KB',
        uploadedAt: '2024-07-20',
        status: 'VERIFIED',
      },
      {
        id: 'doc-2',
        type: 'tax',
        titleUa: 'Витяг з податкового реєстру',
        titleEn: 'Tax Extract',
        fileName: 'nordic_tax_2024.pdf',
        fileSize: '610 KB',
        uploadedAt: '2024-07-20',
        status: 'VERIFIED',
      },
      {
        id: 'doc-3',
        type: 'identity',
        titleUa: 'Підтвердження особи власника',
        titleEn: 'Identity Verification',
        fileName: 'bondar_kyc.png',
        fileSize: '1.9 MB',
        uploadedAt: '2024-07-20',
        status: 'VERIFIED',
      },
    ],
  },
  {
    id: 'ORG-2024-00148',
    name: 'EcoCraft Ceramics',
    categoryUa: 'Дім та затишок',
    categoryEn: 'Home & Living',
    legalEntity: 'ФОП Мельник Дмитро Олегович / 3948172611',
    edrpou: '3948172611',
    registrationDate: '2024-08-27',
    owner: 'Дмитро Мельник',
    email: 'ecocraft@example.com',
    phone: '+380 50 777 8899',
    address: 'вул. Героїв УПА, 73, Львів, 79018',
    iban: 'UA62 3253 6500 0002 6003 9182 7364 5',
    status: 'REJECTED',
    rejectionReason: 'Incomplete Tax Extract: missing official registrar stamp on page 2.',
    descriptionUa:
      'Авторський керамічний посуд ручної роботи з екологічно чистих матеріалів.',
    descriptionEn:
      'Handcrafted ceramic tableware made from eco-friendly natural clay.',
    documents: [
      {
        id: 'doc-1',
        type: 'registration',
        titleUa: 'Свідоцтво про реєстрацію',
        titleEn: 'Registration Certificate',
        fileName: 'ecocraft_reg.pdf',
        fileSize: '940 KB',
        uploadedAt: '2024-08-27',
        status: 'VERIFIED',
      },
      {
        id: 'doc-2',
        type: 'tax',
        titleUa: 'Витяг з податкового реєстру',
        titleEn: 'Tax Extract',
        fileName: 'ecocraft_tax_scan.pdf',
        fileSize: '420 KB',
        uploadedAt: '2024-08-27',
        status: 'FLAGGED',
      },
      {
        id: 'doc-3',
        type: 'identity',
        titleUa: 'Підтвердження особи власника',
        titleEn: 'Identity Verification',
        fileName: 'melnyk_id.jpg',
        fileSize: '1.6 MB',
        uploadedAt: '2024-08-27',
        status: 'VERIFIED',
      },
    ],
  },
  {
    id: 'ORG-2024-00112',
    name: 'Fake Brands Store',
    categoryUa: 'Аксесуари',
    categoryEn: 'Accessories',
    legalEntity: 'N/A / 00000000',
    edrpou: '00000000',
    registrationDate: '2024-08-10',
    owner: 'Невідомий Продавець',
    email: 'suspicious@example.com',
    phone: '+380 99 000 1122',
    address: 'Не вказано',
    iban: 'UA00 0000 0000 0000 0000 0000 0000 0',
    status: 'BANNED',
    rejectionReason: 'Marketplace policy violation: counterfeit merchandise reports.',
    descriptionUa:
      'Порушення правил маркетплейсу: скарги на контрафактну продукцію.',
    descriptionEn:
      'Marketplace policy violation: multiple reports regarding counterfeit goods.',
    documents: [
      {
        id: 'doc-1',
        type: 'registration',
        titleUa: 'Свідоцтво про реєстрацію',
        titleEn: 'Registration Certificate',
        fileName: 'unverified_cert.pdf',
        fileSize: '310 KB',
        uploadedAt: '2024-08-10',
        status: 'FLAGGED',
      },
      {
        id: 'doc-2',
        type: 'tax',
        titleUa: 'Витяг з податкового реєстру',
        titleEn: 'Tax Extract',
        fileName: 'missing_tax_extract.pdf',
        fileSize: '120 KB',
        uploadedAt: '2024-08-10',
        status: 'FLAGGED',
      },
      {
        id: 'doc-3',
        type: 'identity',
        titleUa: 'Підтвердження особи власника',
        titleEn: 'Identity Verification',
        fileName: 'blurry_id.jpg',
        fileSize: '210 KB',
        uploadedAt: '2024-08-10',
        status: 'FLAGGED',
      },
    ],
  },
];

const rejectionPresets = {
  ua: [
    'Недійсний або неповний витяг з податкового реєстру',
    'IBAN не відповідає даним юридичної особи',
    'Нечітке або неповне фото документа підтвердження особи',
    'Невідповідність коду ЄДРПОУ / ІПН реєстраційним документам',
  ],
  en: [
    'Invalid or incomplete Tax Extract document',
    'Bank IBAN does not match the registered legal entity',
    'Blurry or incomplete Identity Verification document',
    'Legal Entity / Tax ID mismatch with submitted certificate',
  ],
};

export default function ShopsModeration() {
  const { locale } = useLanguage();
  const isUa = locale === 'ua';

  const [shops, setShops] = useState(initialShops);
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedShopId, setSelectedShopId] = useState(null);
  const [previewDoc, setPreviewDoc] = useState(null);

  const [rejectModalShopId, setRejectModalShopId] = useState(null);
  const [rejectReason, setRejectReason] = useState('');

  // Styled Toast matching Figma 5379:30735 (342x88 success) & 5379:30736 (340x88 red/warning)
  const [toast, setToast] = useState(null);

  const selectedShop = useMemo(
    () => shops.find((s) => s.id === selectedShopId) || null,
    [shops, selectedShopId]
  );

  const triggerToast = (type, title, message) => {
    setToast({ type, title, message });
    setTimeout(() => {
      setToast((prev) => (prev && prev.message === message ? null : prev));
    }, 4000);
  };

  const handleApprove = (shop) => {
    setShops((prev) =>
      prev.map((s) =>
        s.id === shop.id
          ? {
              ...s,
              status: 'ACTIVE',
              rejectionReason: '',
              documents: s.documents.map((d) => ({ ...d, status: 'VERIFIED' })),
            }
          : s
      )
    );
    triggerToast(
      'success',
      isUa ? 'Верифікацію схвалено' : 'Verification Approved',
      isUa
        ? `${shop.name} (${shop.id}) успішно верифіковано та активовано.`
        : `${shop.name} (${shop.id}) has been verified and activated.`
    );
  };

  const openRejectModal = (shopId) => {
    setRejectModalShopId(shopId);
    setRejectReason('');
  };

  const handleConfirmReject = (e) => {
    e.preventDefault();
    if (!rejectModalShopId) return;
    const targetShop = shops.find((s) => s.id === rejectModalShopId);
    const trimmedReason =
      rejectReason.trim() ||
      (isUa ? 'Документи потребують уточнення' : 'Verification documents require correction');

    setShops((prev) =>
      prev.map((s) =>
        s.id === rejectModalShopId
          ? { ...s, status: 'REJECTED', rejectionReason: trimmedReason }
          : s
      )
    );
    setRejectModalShopId(null);
    setRejectReason('');

    if (targetShop) {
      triggerToast(
        'error',
        isUa ? 'Верифікацію відхилено' : 'Verification Rejected',
        isUa
          ? `${targetShop.name}: ${trimmedReason}`
          : `${targetShop.name}: ${trimmedReason}`
      );
    }
  };

  const handleBan = (shop) => {
    const reason = isUa
      ? 'Акаунт організації заблоковано адміністратором'
      : 'Organization suspended by marketplace administrator';
    setShops((prev) =>
      prev.map((s) =>
        s.id === shop.id ? { ...s, status: 'BANNED', rejectionReason: reason } : s
      )
    );
    triggerToast(
      'error',
      isUa ? 'Магазин заблоковано' : 'Organization Suspended',
      isUa
        ? `${shop.name} (${shop.id}) переведено у статус заблокованих.`
        : `${shop.name} (${shop.id}) has been suspended.`
    );
  };

  const counts = useMemo(
    () => ({
      ALL: shops.length,
      PENDING: shops.filter((s) => s.status === 'PENDING').length,
      ACTIVE: shops.filter((s) => s.status === 'ACTIVE').length,
      REJECTED: shops.filter((s) => s.status === 'REJECTED').length,
      BANNED: shops.filter((s) => s.status === 'BANNED').length,
    }),
    [shops]
  );

  const filteredShops = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return shops.filter((shop) => {
      const matchStatus = filterStatus === 'ALL' || shop.status === filterStatus;
      const matchSearch =
        !q ||
        shop.name.toLowerCase().includes(q) ||
        shop.owner.toLowerCase().includes(q) ||
        shop.id.toLowerCase().includes(q) ||
        shop.legalEntity.toLowerCase().includes(q) ||
        shop.edrpou.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [shops, filterStatus, searchQuery]);

  const getStatusMeta = (status) => {
    switch (status) {
      case 'ACTIVE':
        return {
          label: isUa ? 'Верифіковано' : 'Verified',
          className: 'bg-[#ECFDF5] text-[#047857] border border-[#10B981]/30',
          dot: 'bg-[#00AE37]',
        };
      case 'PENDING':
        return {
          label: isUa ? 'Очікує перевірки' : 'Pending Review',
          className: 'bg-[#FFFBEB] text-[#B45309] border border-[#F59E0B]/30',
          dot: 'bg-[#F59E0B]',
        };
      case 'REJECTED':
        return {
          label: isUa ? 'Відхилено' : 'Rejected',
          className: 'bg-[#FEF2F2] text-[#B91C1C] border border-[#EF4444]/30',
          dot: 'bg-[#FF4E64]',
        };
      case 'BANNED':
      default:
        return {
          label: isUa ? 'Заблоковано' : 'Banned',
          className: 'bg-gray-100 text-gray-700 border border-gray-300',
          dot: 'bg-gray-500',
        };
    }
  };

  const getDocStatusMeta = (status) => {
    if (status === 'VERIFIED') {
      return {
        label: isUa ? 'Перевірено' : 'Verified',
        badge: 'bg-[#ECFDF5] text-[#047857] border border-[#10B981]/30',
      };
    }
    if (status === 'FLAGGED') {
      return {
        label: isUa ? 'Потребує уваги' : 'Flagged',
        badge: 'bg-[#FEF2F2] text-[#B91C1C] border border-[#EF4444]/30',
      };
    }
    return {
      label: isUa ? 'На перевірці' : 'Pending Review',
      badge: 'bg-[#FFFBEB] text-[#B45309] border border-[#F59E0B]/30',
    };
  };

  // Styled Toast Overlay (Figma 5379:30735 & 5379:30736)
  const renderToast = () => {
    if (!toast) return null;
    const isSuccess = toast.type === 'success';
    return (
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 right-6 z-[1100] ${
          isSuccess ? 'w-[342px]' : 'w-[340px]'
        } min-h-[88px] rounded-[12px] px-4 py-3.5 shadow-[0_12px_32px_rgba(7,23,57,0.16)] flex items-start gap-3 transition-all ${
          isSuccess
            ? 'bg-[#ECFDF5] border border-[#10B981]/30 border-l-4 border-l-[#00AE37]'
            : 'bg-[#FEF2F2] border border-[#EF4444]/30 border-l-4 border-l-[#FF4E64]'
        }`}
      >
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
            isSuccess ? 'bg-[#00AE37] text-white' : 'bg-[#FF4E64] text-white'
          }`}
        >
          {isSuccess ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div
            className={`text-[13px] font-bold font-dm leading-tight ${
              isSuccess ? 'text-[#065F46]' : 'text-[#991B1B]'
            }`}
          >
            {toast.title}
          </div>
          <p
            className={`text-[12px] mt-1 leading-snug break-words ${
              isSuccess ? 'text-[#047857]' : 'text-[#B91C1C]'
            }`}
          >
            {toast.message}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setToast(null)}
          aria-label="Close notification"
          className={`p-1 rounded-md transition-colors cursor-pointer shrink-0 ${
            isSuccess
              ? 'text-[#047857]/70 hover:text-[#065F46] hover:bg-[#10B981]/10'
              : 'text-[#B91C1C]/70 hover:text-[#991B1B] hover:bg-[#EF4444]/10'
          }`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
    );
  };

  // Rejection Reason Modal
  const renderRejectModal = () => (
    <Modal
      isOpen={!!rejectModalShopId}
      onClose={() => setRejectModalShopId(null)}
      maxWidth="max-w-[520px]"
    >
      <form onSubmit={handleConfirmReject} className="flex flex-col gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FF4E64]">
            {isUa ? 'Відхилення верифікації' : 'Verification Rejection'}
          </span>
          <h3 className="text-xl font-bold font-dm text-[#071739] mt-1">
            {isUa ? 'Вкажіть причину відхилення' : 'Reject with Reason'}
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            {isUa
              ? 'Коментар буде надіслано власнику організації для виправлення даних.'
              : 'This reason will be shared with the organization owner so they can resubmit.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(isUa ? rejectionPresets.ua : rejectionPresets.en).map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setRejectReason(preset)}
              className={`text-[11px] px-3 py-1.5 rounded-lg border transition-colors cursor-pointer text-left ${
                rejectReason === preset
                  ? 'bg-[#FEF2F2] border-[#FF4E64] text-[#991B1B] font-semibold'
                  : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1.5">
            {isUa ? 'Коментар адміністратора *' : 'Rejection Reason *'}
          </label>
          <textarea
            rows={4}
            required
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            placeholder={
              isUa
                ? 'Опишіть, які документи або реквізити потрібно оновити...'
                : 'Explain what documents or details need correction...'
            }
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:border-[#104c9a] focus:bg-white transition-colors"
          />
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-gray-100">
          <button
            type="button"
            onClick={() => setRejectModalShopId(null)}
            className="px-4 py-2.5 rounded-xl text-xs font-bold bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors cursor-pointer"
          >
            {isUa ? 'Скасувати' : 'Cancel'}
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#FF4E64] hover:bg-[#e13b50] text-white transition-colors cursor-pointer shadow-sm"
          >
            {isUa ? 'Підтвердити відхилення' : 'Confirm Rejection'}
          </button>
        </div>
      </form>
    </Modal>
  );

  // Document Preview Modal
  const renderDocPreviewModal = () => (
    <Modal
      isOpen={!!previewDoc}
      onClose={() => setPreviewDoc(null)}
      maxWidth="max-w-[560px]"
    >
      {previewDoc && (
        <div className="flex flex-col gap-4">
          <div className="border-b border-gray-100 pb-3">
            <span className="text-[11px] font-mono text-gray-400">{previewDoc.fileName}</span>
            <h3 className="text-lg font-bold font-dm text-[#104c9a] mt-0.5">
              {isUa ? previewDoc.titleUa : previewDoc.titleEn}
            </h3>
          </div>

          <div className="rounded-xl border border-dashed border-gray-300 bg-[#f8f9fb] p-6 flex flex-col items-center justify-center text-center gap-3 min-h-[220px]">
            <div className="w-12 h-12 rounded-xl bg-[#104c9a]/10 text-[#104c9a] flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-bold text-gray-800">{previewDoc.fileName}</div>
              <div className="text-xs text-gray-500 mt-1">
                {previewDoc.fileSize} • {isUa ? 'Завантажено' : 'Uploaded'}: {previewDoc.uploadedAt}
              </div>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                getDocStatusMeta(previewDoc.status).badge
              }`}
            >
              {getDocStatusMeta(previewDoc.status).label}
            </span>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setPreviewDoc(null)}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-[#104c9a] text-white hover:bg-[#0c3c7d] transition-colors cursor-pointer"
            >
              {isUa ? 'Закрити' : 'Close'}
            </button>
          </div>
        </div>
      )}
    </Modal>
  );

  // ORG DETAILED PAGE VIEW (Figma 5347:31031)
  if (selectedShop) {
    const statusMeta = getStatusMeta(selectedShop.status);
    return (
      <div className="flex flex-col gap-6 animate-fadeIn">
        {renderToast()}
        {renderRejectModal()}
        {renderDocPreviewModal()}

        {/* Top Back Navigation */}
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setSelectedShopId(null)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-gray-200 text-xs font-bold text-[#104c9a] hover:bg-[#104c9a] hover:text-white transition-colors shadow-sm cursor-pointer"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            <span>{isUa ? 'Назад до списку верифікації' : 'Back to Verification List'}</span>
          </button>

          <span className="text-xs font-mono text-gray-400">
            {isUa ? 'Картка організації' : 'Organization Profile'} • {selectedShop.id}
          </span>
        </div>

        {/* Organization Header Card */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#4b99ff] to-[#071739] text-white flex items-center justify-center font-bold text-xl font-dm shrink-0 shadow-sm">
              {selectedShop.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-bold font-dm text-[#071739]">{selectedShop.name}</h1>
                <span className="px-2.5 py-1 rounded-lg bg-[#f0f4fa] text-[#104c9a] font-mono text-xs font-bold">
                  {selectedShop.id}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${statusMeta.className}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${statusMeta.dot}`} />
                  {statusMeta.label}
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1.5">
                {isUa ? selectedShop.categoryUa : selectedShop.categoryEn} •{' '}
                {isUa ? 'Дата реєстрації:' : 'Registered:'} {selectedShop.registrationDate}
              </p>
            </div>
          </div>

          {/* Primary Moderation Actions */}
          <div className="flex flex-wrap items-center gap-3">
            {selectedShop.status !== 'ACTIVE' && (
              <button
                type="button"
                onClick={() => handleApprove(selectedShop)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00AE37] hover:bg-[#00942e] text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>{isUa ? 'Схвалити верифікацію' : 'Approve Verification'}</span>
              </button>
            )}

            {selectedShop.status !== 'REJECTED' && (
              <button
                type="button"
                onClick={() => openRejectModal(selectedShop.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FEF2F2] hover:bg-[#FF4E64] text-[#B91C1C] hover:text-white border border-[#EF4444]/30 text-xs font-bold transition-colors cursor-pointer"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="15" y1="9" x2="9" y2="15" />
                  <line x1="9" y1="9" x2="15" y2="15" />
                </svg>
                <span>{isUa ? 'Відхилити з причиною' : 'Reject with Reason'}</span>
              </button>
            )}

            {selectedShop.status === 'ACTIVE' && (
              <button
                type="button"
                onClick={() => handleBan(selectedShop)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-800 text-gray-700 hover:text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <span>{isUa ? 'Призупинити магазин' : 'Suspend Store'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Rejection Notice Banner (if rejected or banned with reason) */}
        {selectedShop.rejectionReason && (
          <div className="bg-[#FEF2F2] border border-[#EF4444]/30 border-l-4 border-l-[#FF4E64] rounded-2xl p-4 flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#FF4E64] text-white flex items-center justify-center text-xs font-bold shrink-0">
              !
            </div>
            <div>
              <div className="text-xs font-bold text-[#991B1B]">
                {isUa ? 'Причина відхилення / блокування' : 'Rejection / Suspension Reason'}
              </div>
              <p className="text-xs text-[#B91C1C] mt-0.5">{selectedShop.rejectionReason}</p>
            </div>
          </div>
        )}

        {/* Structured 3-Column Store Information Card (Figma 5347:31031) */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-5">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3.5">
            <div>
              <h2 className="text-base font-bold font-dm text-[#104c9a]">
                {isUa ? 'Інформація про магазин' : 'Store Information'}
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">
                {isUa
                  ? 'Реєстраційні дані, контакти та банківські реквізити організації'
                  : 'Legal registration details, contact profile, and payout banking information'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="bg-[#f8f9fb] p-4 rounded-xl border border-gray-100">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                {isUa ? 'ID магазину' : 'Store ID'}
              </span>
              <span className="block text-sm font-mono font-bold text-[#071739] mt-1">
                {selectedShop.id}
              </span>
            </div>

            <div className="bg-[#f8f9fb] p-4 rounded-xl border border-gray-100">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                {isUa ? 'Назва магазину' : 'Store Name'}
              </span>
              <span className="block text-sm font-bold text-[#071739] mt-1">
                {selectedShop.name}
              </span>
            </div>

            <div className="bg-[#f8f9fb] p-4 rounded-xl border border-gray-100">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                {isUa ? 'Юридична особа / ЄДРПОУ' : 'Legal Entity / Tax ID'}
              </span>
              <span className="block text-sm font-semibold text-[#071739] mt-1">
                {selectedShop.legalEntity}
              </span>
            </div>

            <div className="bg-[#f8f9fb] p-4 rounded-xl border border-gray-100">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                {isUa ? 'Дата реєстрації' : 'Registration Date'}
              </span>
              <span className="block text-sm font-semibold text-[#071739] mt-1">
                {selectedShop.registrationDate}
              </span>
            </div>

            <div className="bg-[#f8f9fb] p-4 rounded-xl border border-gray-100">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                {isUa ? 'Власник / Контактна особа' : 'Owner / Contact Person'}
              </span>
              <span className="block text-sm font-semibold text-[#071739] mt-1">
                {selectedShop.owner}
              </span>
            </div>

            <div className="bg-[#f8f9fb] p-4 rounded-xl border border-gray-100">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Email
              </span>
              <span className="block text-sm font-medium text-[#104c9a] mt-1 break-all">
                {selectedShop.email}
              </span>
            </div>

            <div className="bg-[#f8f9fb] p-4 rounded-xl border border-gray-100">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                {isUa ? 'Телефон' : 'Phone'}
              </span>
              <span className="block text-sm font-semibold text-[#071739] mt-1">
                {selectedShop.phone}
              </span>
            </div>

            <div className="bg-[#f8f9fb] p-4 rounded-xl border border-gray-100">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                {isUa ? 'Юридична адреса' : 'Address'}
              </span>
              <span className="block text-sm font-medium text-[#071739] mt-1">
                {selectedShop.address}
              </span>
            </div>

            <div className="bg-[#f8f9fb] p-4 rounded-xl border border-gray-100">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                {isUa ? 'Банківський IBAN' : 'Bank IBAN'}
              </span>
              <span className="block text-xs font-mono font-bold text-[#071739] mt-1.5 break-all">
                {selectedShop.iban}
              </span>
            </div>
          </div>

          <div className="bg-[#f8f9fb] p-4 rounded-xl border border-gray-100">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
              {isUa ? 'Опис діяльності магазину' : 'Store Description'}
            </span>
            <p className="text-xs text-gray-700 leading-relaxed">
              {isUa ? selectedShop.descriptionUa : selectedShop.descriptionEn}
            </p>
          </div>
        </div>

        {/* Submitted Verification Documents Section (Figma 5347:31031) */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-4">
          <div className="border-b border-gray-100 pb-3.5">
            <h2 className="text-base font-bold font-dm text-[#104c9a]">
              {isUa ? 'Подані документи для верифікації' : 'Submitted Verification Documents'}
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              {isUa
                ? 'Перевірте автентичність реєстраційних та податкових документів перед схваленням'
                : 'Inspect uploaded compliance certificates before approving the organization'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {selectedShop.documents.map((doc) => {
              const docMeta = getDocStatusMeta(doc.status);
              return (
                <div
                  key={doc.id}
                  className="p-4 rounded-xl border border-gray-200 bg-[#f8f9fb] hover:border-[#104c9a]/40 transition-colors flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 text-[#104c9a] flex items-center justify-center shrink-0">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                      </svg>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${docMeta.badge}`}>
                      {docMeta.label}
                    </span>
                  </div>

                  <div>
                    <div className="text-xs font-bold text-[#071739]">
                      {isUa ? doc.titleUa : doc.titleEn}
                    </div>
                    <div className="text-[11px] font-mono text-gray-500 mt-1 truncate">
                      {doc.fileName}
                    </div>
                    <div className="text-[10px] text-gray-400 mt-0.5">
                      {doc.fileSize} • {doc.uploadedAt}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPreviewDoc(doc)}
                    className="w-full py-2 rounded-lg bg-white border border-gray-200 hover:border-[#104c9a] text-[#104c9a] text-xs font-bold transition-colors cursor-pointer"
                  >
                    {isUa ? 'Переглянути документ' : 'View Document'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // VERIFICATION LIST PAGE VIEW (Figma 5310:27408..5323:31861)
  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      {renderToast()}
      {renderRejectModal()}

      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-bold font-dm text-[#104c9a]">
            {isUa ? 'Верифікація та модерація магазинів' : 'Shops Verification & Moderation'}
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            {isUa
              ? 'Перевірка реєстраційних даних, податкових документів та схвалення організацій'
              : 'Review organization registrations, compliance documents, and approve seller stores'}
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'ALL', label: isUa ? `Всі (${counts.ALL})` : `All (${counts.ALL})` },
            {
              id: 'PENDING',
              label: isUa ? `Очікують (${counts.PENDING})` : `Pending (${counts.PENDING})`,
            },
            {
              id: 'ACTIVE',
              label: isUa ? `Верифіковані (${counts.ACTIVE})` : `Verified (${counts.ACTIVE})`,
            },
            {
              id: 'REJECTED',
              label: isUa ? `Відхилені (${counts.REJECTED})` : `Rejected (${counts.REJECTED})`,
            },
            {
              id: 'BANNED',
              label: isUa ? `Заблоковані (${counts.BANNED})` : `Banned (${counts.BANNED})`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterStatus(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filterStatus === tab.id
                  ? 'bg-[#104c9a] text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Search and Verification Table */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-3 bg-[#f8f9fb] px-4 py-2.5 rounded-xl border border-gray-200 focus-within:border-[#104c9a] transition-colors">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-gray-400 shrink-0"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder={
              isUa
                ? 'Пошук за ID організації, назвою, власником або ЄДРПОУ...'
                : 'Search by Store ID, organization name, owner, or Tax ID...'
            }
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent text-xs outline-none text-gray-700 placeholder-gray-400 font-medium"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 font-bold uppercase text-[10px]">
                <th className="py-3 px-4">{isUa ? 'ID організації' : 'Store ID'}</th>
                <th className="py-3 px-4">{isUa ? 'Організація / Категорія' : 'Organization / Category'}</th>
                <th className="py-3 px-4">{isUa ? 'Юр. особа / ЄДРПОУ' : 'Legal Entity / Tax ID'}</th>
                <th className="py-3 px-4">{isUa ? 'Власник / Контакти' : 'Owner / Contact'}</th>
                <th className="py-3 px-4">{isUa ? 'Дата реєстрації' : 'Registration Date'}</th>
                <th className="py-3 px-4">{isUa ? 'Статус' : 'Status'}</th>
                <th className="py-3 px-4 text-right">{isUa ? 'Дії' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredShops.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-xs text-gray-400 font-medium">
                    {isUa
                      ? 'Організацій за вашим запитом не знайдено.'
                      : 'No organizations match the current filter.'}
                  </td>
                </tr>
              ) : (
                filteredShops.map((shop) => {
                  const statusMeta = getStatusMeta(shop.status);
                  return (
                    <tr
                      key={shop.id}
                      onClick={() => setSelectedShopId(shop.id)}
                      className="hover:bg-[#f8f9fb] transition-colors cursor-pointer"
                    >
                      <td className="py-3.5 px-4 font-mono font-bold text-[#104c9a] whitespace-nowrap">
                        {shop.id}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-gray-900">{shop.name}</div>
                        <div className="text-[11px] text-gray-400">
                          {isUa ? shop.categoryUa : shop.categoryEn}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-gray-800">{shop.legalEntity}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-gray-800">{shop.owner}</div>
                        <div className="text-[11px] text-gray-400">{shop.phone}</div>
                      </td>
                      <td className="py-3.5 px-4 text-gray-500 whitespace-nowrap">
                        {shop.registrationDate}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${statusMeta.className}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${statusMeta.dot}`} />
                          {statusMeta.label}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedShopId(shop.id);
                          }}
                          className="bg-[#f0f4fa] hover:bg-[#104c9a] text-[#104c9a] hover:text-white font-bold px-3.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer"
                        >
                          {isUa ? 'Деталі' : 'Review'}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
