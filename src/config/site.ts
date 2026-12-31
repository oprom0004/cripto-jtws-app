export const SITE = {
  brandName: 'CriptoGuía',
  domainDisplay: 'cripto.jtws.app',
  siteUrl: 'https://cripto.jtws.app',
  tagline: 'Comunidad de Aprendizaje Crypto',
  description:
    'Guías verificadas en español sobre Bitcoin, USDT, seguridad Web3, pagos con criptomonedas, calculadoras de trading y comparativas de exchanges.',
  locale: 'es',
  lang: 'es',
  okxReferralCode: 'ACE528829',
  okxReferralUrl: 'https://www.okx.com/join/ACE528829',
  okxRebateLabel: '20% de reembolso en comisiones',
  okxAndroidApkUrl: 'https://static.okx.com/upgradeapp/okx-android.apk',
  okxWindowsUrl: 'https://static.okx.com/upgradeapp/OKX-setup.exe',
  okxMacArmUrl: 'https://static.okx.com/upgradeapp/OKX-mac-Apple-Silicon.dmg',
  umamiWebsiteId: 'cc91141a-616e-43a0-adf1-3e846a50f6e1',
  umamiScriptUrl: 'https://umamimy.vercel.app/script.js',
  updatedDate: '2027-01-01',
};

export interface CategoryMeta {
  slug: string;
  name: string;
  shortDesc: string;
  stage: number;
  icon: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'okx',
    name: 'OKX',
    shortDesc: 'Guía completa de OKX en español: OKX Web, descarga de app oficial, comisiones, código -20% y comparativa con Binance.',
    stage: 1,
    icon: '01',
  },
  {
    slug: 'usdt',
    name: 'USDT y Pagos',
    shortDesc: 'Cómo comprar USDT en México, Colombia, Argentina y Chile con bancos locales, pagar servicios online (VPS/IA/SaaS) y comparar redes TRC20 vs Arbitrum.',
    stage: 2,
    icon: '02',
  },
  {
    slug: 'acciones',
    name: 'Acciones EE. UU.',
    shortDesc: 'Cómo invertir en acciones tecnológicas como Nvidia, Tesla y AMD desde Latinoamérica usando brokers o activos RWA con USDT.',
    stage: 3,
    icon: '03',
  },
  {
    slug: 'seguridad',
    name: 'Seguridad Web3',
    shortDesc: 'Protección 2FA, Passkey, lista blanca de retiros y prevención de apps falsas o ataques address poisoning.',
    stage: 4,
    icon: '04',
  },
  {
    slug: 'principiantes',
    name: 'Bitcoin y Fundamentos',
    shortDesc: 'Desde cero: cómo comprar Bitcoin por primera vez desde 10 USD y dominar el mercado Spot.',
    stage: 5,
    icon: '05',
  },
];
