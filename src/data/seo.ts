// Metadatos SEO de las páginas principales del sitio.
// Se reutilizan para construir títulos y descripciones consistentes.
export type SEOPrice = number | string;

export type SEOOfferInput = {
  name: string;
  description?: string;
  price?: SEOPrice;
  originalPrice?: SEOPrice;
  url?: string;
};

export type SEOOffer = Omit<SEOOfferInput, 'price' | 'originalPrice'> & {
  price: number;
  originalPrice?: number;
  discountPercent?: number;
};

export type SEOServiceInput = {
  slug: string;
  title: string;
  description: string;
  price?: SEOPrice;
  originalPrice?: SEOPrice;
  subServices?: readonly SEOServiceSubServiceInput[];
};

export type SEOServiceSubServiceInput = {
  slug: string;
  name: string;
  description: string;
  price?: SEOPrice;
  originalPrice?: SEOPrice;
};

export type SEOOfferSchema = {
  '@type': 'Offer';
  '@id'?: string;
  url?: string;
  price: number;
  priceCurrency: 'CLP';
  priceSpecification?: {
    '@type': 'UnitPriceSpecification';
    name: 'Precio habitual';
    price: number;
    priceCurrency: 'CLP';
    priceType: 'https://schema.org/StrikethroughPrice';
  };
};

/**
 * Convierte precios escritos con formato chileno (por ejemplo, 149.990)
 * a enteros CLP. Los valores no numéricos, como "Consultar", se descartan.
 * Los números JavaScript deben ser enteros seguros: un decimal como 149.990
 * no representa 149.990 CLP y no se redondea silenciosamente.
 */
export function normalizeCLPPrice(value: SEOPrice | null | undefined): number | undefined {
  if (typeof value === 'number') {
    return Number.isSafeInteger(value) && value > 0 ? value : undefined;
  }

  if (typeof value !== 'string') return undefined;

  const digits = value.replace(/[^\d]/g, '');
  if (!digits) return undefined;

  const normalized = Number(digits);
  return Number.isSafeInteger(normalized) && normalized > 0 ? normalized : undefined;
}

export function formatCLPPrice(value: SEOPrice | null | undefined): string | undefined {
  const normalized = normalizeCLPPrice(value);
  return normalized === undefined
    ? undefined
    : new Intl.NumberFormat('es-CL', { maximumFractionDigits: 0 }).format(normalized);
}

/**
 * Calcula el descuento únicamente cuando existe un precio habitual explícito
 * y superior al precio actual. No crea precios anteriores por aproximación.
 */
export function getDiscountPercent(
  price: SEOPrice | null | undefined,
  originalPrice: SEOPrice | null | undefined,
): number | undefined {
  const current = normalizeCLPPrice(price);
  const regular = normalizeCLPPrice(originalPrice);
  if (current === undefined || regular === undefined || regular <= current) return undefined;

  const discount = Math.round((1 - current / regular) * 100);
  return discount > 0 ? discount : undefined;
}

/**
 * Crea una oferta SEO solo cuando existe un precio actual numérico.
 * El precio habitual solo se conserva si viene explícito y es superior al actual.
 */
export function createSEOOffer(input: SEOOfferInput): SEOOffer | undefined {
  const price = normalizeCLPPrice(input.price);
  if (price === undefined) return undefined;

  const originalPrice = normalizeCLPPrice(input.originalPrice);
  const validOriginalPrice = originalPrice !== undefined && originalPrice > price
    ? originalPrice
    : undefined;
  const discountPercent = getDiscountPercent(price, validOriginalPrice);

  return {
    name: input.name,
    ...(input.description ? { description: input.description } : {}),
    price,
    ...(validOriginalPrice !== undefined ? { originalPrice: validOriginalPrice } : {}),
    ...(discountPercent !== undefined ? { discountPercent } : {}),
    ...(input.url ? { url: input.url } : {}),
  };
}

/**
 * Reúne los precios de las categorías principales desde la misma estructura
 * que alimenta las tarjetas visibles del índice de servicios. Los valores
 * "Consultar" y "A convenir" quedan fuera del marcado como importes.
 */
export function createSEOOffersFromServices(
  services: readonly SEOServiceInput[],
  basePath = '/servicios',
): SEOOffer[] {
  const rootPath = basePath.replace(/\/+$/, '');

  return services
    .map((service) => {
      const servicePath = `${rootPath}/${service.slug}`;
      const categoryOffer = createSEOOffer({
        name: service.title,
        description: service.description,
        price: service.price,
        originalPrice: service.originalPrice,
        url: servicePath,
      });

      // El índice muestra tarjetas de categorías, no de subservicios. El
      // catálogo global debe reflejar únicamente esas ofertas visibles.
      return categoryOffer;
    })
    .filter((offer): offer is SEOOffer => Boolean(offer));
}

/**
 * Normaliza las URLs internas usadas por canonical, Service y Offer.
 * Se eliminan query/hash y se conserva una única convención con trailing slash.
 */
export function normalizeSEOUrl(value: string | URL, site: URL): string | undefined {
  try {
    const candidate = new URL(value, site);
    if (candidate.origin !== site.origin) return undefined;

    candidate.search = '';
    candidate.hash = '';
    if (candidate.pathname !== '/' && !candidate.pathname.endsWith('/')) {
      candidate.pathname += '/';
    }

    return candidate.href;
  } catch {
    return undefined;
  }
}

export function getOfferId(url: string): string {
  return `${url}#offer`;
}

export function toOfferSchema(
  offer: SEOOfferInput,
  url?: string,
): SEOOfferSchema | undefined {
  const normalizedOffer = createSEOOffer(offer);
  if (!normalizedOffer) return undefined;

  return {
    '@type': 'Offer',
    ...(url ? { '@id': getOfferId(url), url } : {}),
    price: normalizedOffer.price,
    priceCurrency: 'CLP',
    ...(normalizedOffer.originalPrice !== undefined
      ? {
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            name: 'Precio habitual',
            price: normalizedOffer.originalPrice,
            priceCurrency: 'CLP',
            priceType: 'https://schema.org/StrikethroughPrice',
          },
        }
      : {}),
  };
}

export const seo = {
  home: {
    title: 'Saxofonista para eventos en Chile | SaxEventos',
    description:
      'Saxofón en vivo para matrimonios, bodas, celebraciones y empresas en todo Chile. SaxEventos ofrece repertorio personalizado y una experiencia musical memorable.',
  },
  servicios: {
    title: 'Servicios de saxofón en vivo para eventos | SaxEventos',
    description:
      'Saxofón en vivo para bodas, cócteles, cumpleaños y empresas en Chile. Revisa propuestas con precios promocionales publicados o solicita una cotización a medida.',
  },
  sobreMi: {
    title: 'Moisés Larenas, saxofonista para eventos | SaxEventos',
    description: 'Conoce a Moisés Larenas, saxofonista profesional que crea experiencias musicales cercanas para matrimonios, celebraciones y eventos en todo Chile.',
  },
  contacto: {
    title: 'Contacto y cotizaciones de saxofón | SaxEventos',
    description: 'Solicita disponibilidad y cotiza saxofón en vivo para tu matrimonio, boda, celebración o evento empresarial. Cuéntanos tu fecha, ciudad y horario.',
  },
  galeria: {
    title: 'Galería de saxofón en vivo | SaxEventos',
    description: 'Revisa fotografías de presentaciones de saxofón en vivo en matrimonios, celebraciones, ceremonias y eventos de SaxEventos en todo Chile.',
  },
  faq: {
    title: 'Preguntas frecuentes sobre saxofón | SaxEventos',
    description: 'Resuelve tus dudas sobre reservas, duración, repertorio, disponibilidad y presentaciones de saxofón en vivo para matrimonios y eventos en Chile.',
  },
  terminos: {
    title: 'Términos y condiciones | SaxEventos',
    description: 'Revisa los términos y condiciones de SaxEventos para contratar servicios de saxofón en vivo en matrimonios, celebraciones y eventos en Chile.',
  },
  repertorio: {
    title: 'Repertorio musical para eventos | SaxEventos',
    description: 'Explora canciones románticas, bailables y de bossa nova para ambientar matrimonios, celebraciones y eventos con saxofón en vivo en Chile.',
  },
} as const;

export type SEOPage = keyof typeof seo;
