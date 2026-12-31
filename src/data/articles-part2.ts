import type { Article } from './types';

export const ARTICLES_PART2: Article[] = [
  {
    slug: 'usdt/pagar-online',
    title: 'Cómo pagar servicios online, VPS y suscripciones con USDT en 2027',
    description:
      'Guía práctica 2027 para pagar servidores VPS, dominios, APIs de IA, software y servicios internacionales con USDT ahorrando comisiones de red y bloqueos bancarios.',
    category: 'usdt',
    featured: true,
    publishedAt: '2026-12-22',
    verifiedAt: '2027-01-01',
    readingMinutes: 6,
    tldr: [
      'Miles de proveedores digitales (VPS, dominios, herramientas SaaS, servicios freelance y tarjetas cripto) aceptan USDT en 2027 sin bloqueos de tarjetas locales.',
      'El error más caro al pagar con USDT es elegir la red equivocada o no sumar la comisión de retiro del exchange al monto exacto de la factura.',
      'Prioriza siempre redes rápidas y baratas como Arbitrum, Optimism, Polygon o TRC20 según lo que indique el comercio.',
    ],
    sections: [
      {
        id: 'por-que-pagar-usdt',
        heading: 'Por qué cada vez más usuarios pagan servicios digitales con USDT',
        paragraphs: [
          'En Latinoamérica y mercados internacionales, las tarjetas bancarias locales suelen sufrir rechazos en pagos en dólares, recargos cambiarios del 3% al 8% o bloqueos antifraude al contratar servidores, dominios o APIs de inteligencia artificial.',
          'Pagar con USDT resuelve ambos problemas: el monto se fija en dólares exactos, la liquidación tarda entre 10 segundos y 2 minutos, y no expones los datos de tu tarjeta bancaria.',
        ],
      },
      {
        id: 'checklist-pago-exacto',
        heading: 'Protocolo de 5 pasos para que tu pago con USDT se acredite al instante',
        paragraphs: [
          'Las pasarelas de pago cripto (como NOWPayments, CoinGate, Cryptomus o BTCPay) suelen esperar un monto exacto dentro de una ventana de 15 a 30 minutos:',
        ],
        bullets: [
          'Verifica el activo y la red exacta que pide la factura (por ejemplo: USDT en red TRC20 o USDT en Arbitrum One).',
          'Fíjate en la comisión de retiro que muestra tu exchange (OKX muestra claramente «Cantidad a recibir» antes de confirmar).',
          'Ajusta el monto a enviar para que la «Cantidad a recibir» coincida exactamente con el importe de la factura (ni 0.5 USDT menos).',
          'Comprueba los primeros 6 y los últimos 6 caracteres de la dirección de destino antes de aprobar con tu 2FA.',
          'Guarda el TxID (hash de transacción) hasta que el proveedor marque el pedido como pagado.',
        ],
      },
      {
        id: 'conversion-rapida',
        heading: '¿Y si el comercio solo acepta USDC, Litecoin o Bitcoin?',
        paragraphs: [
          'Si ya tienes USDT en tu cuenta de OKX y una tienda solo acepta USDC, BTC o LTC, puedes hacer una conversión instantánea en el mercado spot (con comisiones mínimas y 20% de reembolso usando el código ACE528829) y retirar directamente en el activo requerido.',
        ],
        contextualLinks: [
          { label: 'Hub USDT Latinoamérica', href: '/usdt/' },
          { label: 'Comprar USDT en Colombia (Nequi/Bancolombia)', href: '/usdt/comprar-colombia/' },
          { label: 'Comprar USDT en México (SPEI)', href: '/usdt/comprar-mexico/' },
          { label: 'Comparar redes TRC20 vs Arbitrum', href: '/usdt/trc20-vs-arbitrum/' },
        ],
      },
    ],
    faq: [
      {
        q: '¿Qué pasa si envío 1 USDT de menos por la comisión de red?',
        a: 'La factura quedará marcada como «Pago parcial» y tendrás que contactar a soporte del proveedor o enviar la diferencia, pagando una segunda comisión de red. Verifica siempre el campo «Cantidad a recibir».',
      },
      {
        q: '¿Qué red conviene elegir si el comercio ofrece varias opciones?',
        a: 'Si el proveedor acepta Arbitrum, Optimism o Polygon, suelen ser las más económicas (menos de 0.30 USD). Si solo ofrece TRC20 y ERC20, TRC20 suele ser más rápida y barata que ERC20 en horas pico.',
      },
    ],
    verificationNote:
      'Verificado el 2027-01-01: flujo de retiro exacto en exchanges y compatibilidad con pasarelas cripto estándar.',
  },
  {
    slug: 'usdt/trc20-vs-arbitrum',
    title: 'Redes USDT en 2027: TRC20 vs Arbitrum vs ERC20 (comisiones y tiempos)',
    description:
      'Compara las principales redes para transferir USDT en 2027: cuánto cuesta enviar por TRC20, Arbitrum, Polygon, Solana y ERC20 y cómo evitar perder fondos.',
    category: 'usdt',
    publishedAt: '2026-12-22',
    verifiedAt: '2027-01-01',
    readingMinutes: 5,
    tldr: [
      'Enviar USDT por la red equivocada es uno de los errores más costosos: emisor y receptor deben usar exactamente la misma red.',
      'Arbitrum, Optimism y Polygon ofrecen las comisiones más bajas (0.10–0.30 USD) y confirmación en segundos.',
      'TRC20 sigue siendo la red más aceptada en comercios y plataformas P2P, mientras que ERC20 solo conviene para montos grandes hacia protocolos de Ethereum.',
    ],
    sections: [
      {
        id: 'tabla-redes-usdt',
        heading: 'Comparativa de redes USDT en 2027',
        paragraphs: [
          'Aunque el token siempre vale 1 USD, la «autopista» (blockchain) que elijas determina tanto el costo del retiro como el tiempo de llegada:',
        ],
        table: {
          headers: ['Red', 'Prefijo de dirección', 'Costo típico retiro', 'Tiempo', 'Uso recomendado'],
          rows: [
            ['Arbitrum One', '0x...', '~0.10 – 0.30 USDT', '15 – 45 seg', 'Transferencias entre exchanges y pagos baratos'],
            ['Polygon (POS)', '0x...', '~0.10 – 0.50 USDT', '30 – 60 seg', 'Pagos pequeños y DeFi económico'],
            ['TRON (TRC20)', 'T...', '~1.00 – 1.50 USDT', '1 – 2 min', 'Máxima compatibilidad con comercios y wallets'],
            ['Solana (SPL)', 'Base58 (sin 0x)', '~0.50 – 1.00 USDT', '10 – 30 seg', 'Ecosistema Solana y alta velocidad'],
            ['Ethereum (ERC20)', '0x...', '~2.00 – 8.00 USDT', '2 – 5 min', 'Montos altos o custodia institucional en Ethereum'],
          ],
        },
      },
      {
        id: 'regla-oro-redes',
        heading: 'La regla de oro para no equivocarte de red',
        paragraphs: [
          'Fíjate en el formato de la dirección, pero no confíes solo en él: Ethereum, Arbitrum, Optimism, Polygon y BNB Chain comparten direcciones que empiezan por «0x». Antes de retirar, verifica siempre el nombre exacto de la red en la pantalla de depósito del receptor.',
        ],
        contextualLinks: [
          { label: 'Hub USDT Latinoamérica', href: '/usdt/' },
          { label: 'Cómo pagar servicios online con USDT', href: '/usdt/pagar-online/' },
          { label: 'Evitar ataques Address Poisoning en USDT', href: '/seguridad/address-poisoning/' },
        ],
      },
    ],
    faq: [
      {
        q: '¿Puedo enviar USDT de red TRC20 a una dirección ERC20?',
        a: 'No. Las direcciones TRC20 empiezan por «T» y las ERC20 por «0x»; son redes incompatibles y los exchanges bloquearán el formato o los fondos podrían perderse.',
      },
    ],
    verificationNote:
      'Verificado el 2027-01-01: rangos promedio de comisiones de retiro USDT en exchanges de primer nivel.',
  },
  {
    slug: 'comprar-bitcoin',
    title: 'Cómo comprar Bitcoin por primera vez en 2027: guía segura desde 10 USD',
    description:
      'No necesitas comprar un Bitcoin entero. Aprende paso a paso cómo comprar fracciones de BTC desde 10 USD en 2027, elegir orden limit o mercado y proteger tu cuenta.',
    category: 'principiantes',
    publishedAt: '2026-12-23',
    verifiedAt: '2027-01-01',
    readingMinutes: 5,
    tldr: [
      'Bitcoin es divisible hasta en 100 millones de partes (satoshis): puedes empezar a comprar desde 10 USD sin problema.',
      'La forma más disciplinada para principiantes es el DCA (compras periódicas fijas) en lugar de intentar adivinar el punto mínimo exacto.',
      'Usa siempre órdenes en el mercado Spot (par BTC/USDT) en vez de botones de «compra rápida» con spreads elevados.',
    ],
    sections: [
      {
        id: 'mito-bitcoin-entero',
        heading: 'Cuánto dinero se necesita realmente para empezar',
        paragraphs: [
          'Uno de los mitos más extendidos entre principiantes es creer que hay que comprar 1 BTC completo. En cualquier exchange regulado puedes comprar 10, 50 o 100 USD en Bitcoin y acumular gradualmente.',
          'Puedes simular cuánto habrías acumulado invirtiendo una cantidad fija semanal o mensual con nuestra Calculadora DCA gratuita.',
        ],
      },
      {
        id: 'spot-vs-compra-rapida',
        heading: 'Compra rápida vs mercado Spot (BTC/USDT)',
        paragraphs: [
          'Una vez que ya tienes USDT en tu cuenta (por ejemplo tras comprar por P2P con tu moneda local), entra al apartado «Operar → Spot» y busca el par BTC/USDT:',
        ],
        bullets: [
          'Orden de Mercado (Market): compra al instante al mejor precio disponible (comisión taker 0.10%, o 0.08% efectivo con reembolso del 20%).',
          'Orden Límite (Limit): tú fijas el precio al que deseas comprar (comisión maker 0.08%, o 0.064% efectivo con reembolso del 20%).',
          'Evita el apalancamiento (futuros) durante tus primeros meses hasta dominar la gestión de riesgo.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Conviene dejar mis primeros 100 USD de Bitcoin en el exchange o pasarlos a wallet fría?',
        a: 'Para montos pequeños, dejarlos en un exchange sólido con 2FA y Passkey suele ser más práctico que pagar comisiones de red Bitcoin. Cuando acumules una suma relevante para tu patrimonio, evalúa una hardware wallet.',
      },
    ],
    verificationNote:
      'Verificado el 2027-01-01: mínimos de orden spot BTC/USDT y estructura de tarifas maker/taker.',
  },
  {
    slug: 'acciones/nvidia-tesla',
    title: 'Cómo comprar acciones de Nvidia y Tesla desde Latinoamérica en 2027 (Brokers vs USDT)',
    description:
      'Guía práctica 2027: compara brokers regulados de EE. UU. vs activos RWA con USDT para invertir en Nvidia (NVDA) y Tesla (TSLA) desde Latinoamérica sin pagar 40 USD en SWIFT.',
    category: 'acciones',
    publishedAt: '2026-12-23',
    verifiedAt: '2027-01-01',
    readingMinutes: 6,
    tldr: [
      'Desde Latinoamérica puedes exponerte a acciones como Nvidia (NVDA) o Tesla (TSLA) mediante brokers tradicionales regulados (IBKR, Charles Schwab, Hapi) o mediante activos sintéticos/tokenizados RWA vinculados a USDT.',
      'Los brokers tradicionales ofrecen propiedad directa de la acción y dividendos, pero exigen transferencias bancarias internacionales (SWIFT) más costosas.',
      'El ecosistema cripto + USDT permite fondeo rápido 24/7 y acceso a activos RWA on-chain, aunque conviene entender bien los riesgos de emisor y liquidez.',
    ],
    sections: [
      {
        id: 'dos-caminos-acciones',
        heading: 'Brokers tradicionales vs exposición RWA / on-chain con USDT',
        paragraphs: [
          'Muchos inversores de México, Argentina, Colombia y España quieren invertir en empresas líderes de inteligencia artificial y tecnología como Nvidia, Tesla o AMD sin pagar 40 USD por cada transferencia SWIFT.',
        ],
        table: {
          headers: ['Aspecto', 'Broker tradicional EE. UU.', 'Activos RWA / On-chain con USDT'],
          rows: [
            ['Fondeo desde LatAm', 'Transferencia SWIFT o fintechs (1–3 días)', 'USDT vía P2P local en minutos'],
            ['Horario de operación', 'Horario de bolsa NYSE/NASDAQ', '24/7 en mercados on-chain'],
            ['Propiedad y dividendos', 'Acción real custodiada (SIPC)', 'Seguimiento de precio / token respaldado'],
            ['Monto mínimo', 'Desde 1 USD en fracciones', 'Desde 5 – 10 USDT'],
          ],
        },
      },
      {
        id: 'puente-usdt',
        heading: 'Cómo usar USDT como puente de liquidez',
        paragraphs: [
          'Incluso si decides usar plataformas multiactivo o wallets Web3 que integran protocolos RWA, el primer paso suele ser convertir tu moneda local a USDT con el menor spread posible en un exchange líquido como OKX y luego mover tus fondos por una red de bajo costo como Arbitrum.',
        ],
        contextualLinks: [
          { label: 'Cómo comprar USDT en Latinoamérica', href: '/usdt/' },
          { label: 'Comparativa redes TRC20 vs Arbitrum', href: '/usdt/trc20-vs-arbitrum/' },
          { label: 'OKX vs Binance: comisiones reales', href: '/okx/vs-binance/' },
        ],
      },
    ],
    faq: [
      {
        q: '¿Los tokens RWA de acciones pagan dividendos igual que un broker?',
        a: 'Depende del emisor del token RWA; algunos reflejan el rendimiento total en el precio y otros solo replican el precio spot. Lee siempre la documentación del protocolo antes de comprar.',
      },
    ],
    verificationNote:
      'Verificado el 2027-01-01: comparativa educativa entre fondeo tradicional SWIFT y ecosistemas RWA con USDT.',
  },
  {
    slug: 'seguridad/2fa-passkey',
    title: 'Seguridad Crypto 2027: configura 2FA, Passkey y lista blanca en 5 minutos',
    description:
      'Checklist práctico de seguridad para proteger tu cuenta de OKX o cualquier exchange en 2027: Passkeys, Google Authenticator, código antiphishing y lista blanca de retiros.',
    category: 'seguridad',
    publishedAt: '2026-12-23',
    verifiedAt: '2027-01-01',
    readingMinutes: 5,
    tldr: [
      'El SMS es el método 2FA más débil por el riesgo de SIM Swapping; sustitúyelo hoy mismo por una app TOTP (Google Authenticator) o Passkey biométrico.',
      'Activar el «Código antiphishing» en tu cuenta hace que cada correo legítimo del exchange incluya tu palabra secreta personal.',
      'La lista blanca de direcciones de retiro bloquea salidas a direcciones nuevas durante 24 horas, dándote margen incluso si alguien roba tu contraseña.',
    ],
    sections: [
      {
        id: 'cuatro-capas-seguridad',
        heading: 'Las 4 capas obligatorias antes de depositar fondos',
        paragraphs: [
          'Más del 90% de las pérdidas de cuentas en exchanges no ocurren por hackeos al servidor, sino por contraseñas reutilizadas, phishing por correo o robo de SMS. Configura estas cuatro defensas:',
        ],
        bullets: [
          'Passkey (Llave de acceso): vincula Face ID, Touch ID o Windows Hello. Es prácticamente inmune a sitios web falsos de phishing porque valida el dominio criptográficamente.',
          'App de autenticación (2FA TOTP): usa Google Authenticator o Ente Auth y guarda la clave semilla de respaldo en papel fuera de internet.',
          'Código antiphishing personalizado: elige una frase corta única; si recibes un correo de «soporte» sin esa frase, es estafa segura.',
          'Lista blanca de retiros: restringe los retiros únicamente a tus propias direcciones previamente aprobadas.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Qué hago si pierdo el teléfono donde tenía Google Authenticator?',
        a: 'Si guardaste la clave de recuperación en papel al activarlo, puedes restaurarlo en 1 minuto en un teléfono nuevo. Si no, tendrás que pasar por el proceso de restablecimiento con verificación facial (KYC) del exchange.',
      },
    ],
    verificationNote:
      'Verificado el 2027-01-01: soporte de Passkeys FIDO2 y lista blanca de retiros en exchanges principales.',
  },
  {
    slug: 'seguridad/address-poisoning',
    title: 'Address Poisoning en USDT (2027): qué es la estafa de 0 USDT y 3 reglas para evitarla',
    description:
      'Cómo funciona el ataque de Address Poisoning (envenenamiento de direcciones) que roba fondos en USDT TRC20/ERC20 y el checklist de 30 segundos para verificar tu dirección antes de enviar.',
    category: 'seguridad',
    publishedAt: '2026-12-24',
    verifiedAt: '2027-01-01',
    readingMinutes: 5,
    tldr: [
      'En un ataque de Address Poisoning, el atacante genera una dirección casi idéntica (mismos primeros y últimos caracteres) y envía 0 USDT a tu wallet para colarse en tu historial.',
      'Si copias la dirección desde tu historial de transacciones en lugar de tu libreta de direcciones guardadas, podrías enviar tus fondos al atacante.',
      'Usa siempre la libreta de direcciones (Address Book) del exchange y verifica al menos 8 caracteres del inicio, medio y final.',
    ],
    sections: [
      {
        id: 'como-funciona-ataque',
        heading: 'Cómo funciona el envenenamiento de direcciones',
        paragraphs: [
          'Los atacantes monitorean la blockchain en tiempo real. Cuando detectan que enviaste USDT a una dirección habitual, utilizan software para generar una dirección falsa que coincide con los primeros 4 y últimos 4 caracteres de tu destinatario real, y luego ejecutan una transferencia de 0 USD o 0.001 USDT hacia tu wallet.',
          'Días después, si tienes prisa y copias la última dirección de tu historial sin mirar el bloque central, el dinero termina en manos del atacante de forma irreversible.',
        ],
        contextualLinks: [
          { label: 'Configurar 2FA, Passkey y lista blanca', href: '/seguridad/2fa-passkey/' },
          { label: 'Descargar OKX App oficial (sin clones)', href: '/okx/apk/' },
          { label: 'Comparar redes USDT (TRC20 vs Arbitrum)', href: '/usdt/trc20-vs-arbitrum/' },
        ],
      },
      {
        id: 'como-evitarlo',
        heading: 'Tres hábitos que eliminan este riesgo al 100%',
        paragraphs: [
          'No necesitas herramientas complejas para neutralizar el address poisoning:',
        ],
        bullets: [
          'Nunca copies direcciones desde el historial de movimientos recientes.',
          'Guarda tus direcciones frecuentes en la «Libreta de direcciones» oficial de tu exchange o wallet con una etiqueta clara.',
          'En envíos superiores a 500 USDT, haz primero un envío de prueba de 5 USDT (en redes baratas como Arbitrum cuesta apenas centavos) y verifica la llegada antes del resto.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Si recibo una transacción de 0 USDT desconocida significa que hackearon mi wallet?',
        a: 'No. Cualquiera puede enviar transacciones a tu dirección pública. Simplemente ignora esos movimientos y nunca copies direcciones desde el historial.',
      },
    ],
    verificationNote:
      'Verificado el 2027-01-01: buenas prácticas de verificación on-chain en redes EVM y TRON.',
  },
];
