'use client';

import Image from 'next/image';
import { APP_CONFIG } from '@/shared/constants/app';

interface PayPalDonateButtonProps {
  purpose?: string;
  floating?: boolean;
}

const DONATE_URL = 'https://www.paypal.com/donate/?hosted_button_id=TJSTL47TGA9WQ';

export const PayPalDonateButton = ({
  purpose = `Apoya el desarrollo de ${APP_CONFIG.name} para mantenerlo gratis y seguir mejorándolo.`,
  floating = false,
}: PayPalDonateButtonProps) => {
  if (floating) {
    return (
      <a
        href={DONATE_URL}
        target="_blank"
        rel="noreferrer"
        aria-label={`Donar con PayPal a ${APP_CONFIG.name}`}
        title={`Donar con PayPal a ${APP_CONFIG.name}`}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-xl hover:bg-blue-500 transition-colors"
      >
        <Image
          src="https://upload.wikimedia.org/wikipedia/commons/0/0e/PayPal_2024_%28Icon%29.svg"
          alt="PayPal"
          width={20}
          height={20}
          className="h-5 w-5 rounded-sm bg-white"
        />
        <span>Donar a {APP_CONFIG.name}</span>
      </a>
    );
  }

  return (
    <div className="mt-4">
      <p className="text-xs text-gray-400 mb-2">{purpose}</p>
      <a
        href={DONATE_URL}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 transition-colors"
      >
        Donar con PayPal a {APP_CONFIG.name}
      </a>
    </div>
  );
};
