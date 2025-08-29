// SEO utility functions for managing meta tags and structured data

/**
 * Updates document meta tags for SEO optimization
 * @param {Object} seoData - SEO configuration object
 */
export const updateSEO = (seoData) => {
  const {
    title,
    description,
    keywords,
    ogTitle,
    ogDescription,
    ogImage,
    ogUrl,
    twitterTitle,
    twitterDescription,
    twitterImage,
    canonicalUrl,
    author,
    robots = 'index, follow',
    lang = 'es'
  } = seoData

  // Update document title
  if (title) {
    document.title = title
  }

  // Update or create meta tags
  const updateMetaTag = (name, content, property = false) => {
    if (!content) return
    
    const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`
    let meta = document.querySelector(selector)
    
    if (!meta) {
      meta = document.createElement('meta')
      if (property) {
        meta.setAttribute('property', name)
      } else {
        meta.setAttribute('name', name)
      }
      document.head.appendChild(meta)
    }
    
    meta.setAttribute('content', content)
  }

  // Basic SEO meta tags
  updateMetaTag('description', description)
  updateMetaTag('keywords', keywords)
  updateMetaTag('author', author)
  updateMetaTag('robots', robots)
  updateMetaTag('language', lang)
  updateMetaTag('viewport', 'width=device-width, initial-scale=1.0')

  // Open Graph meta tags
  updateMetaTag('og:title', ogTitle || title, true)
  updateMetaTag('og:description', ogDescription || description, true)
  updateMetaTag('og:image', ogImage, true)
  updateMetaTag('og:url', ogUrl || window.location.href, true)
  updateMetaTag('og:type', 'website', true)
  updateMetaTag('og:site_name', 'Generador de Hashtags', true)
  updateMetaTag('og:locale', 'es_ES', true)

  // Twitter Card meta tags
  updateMetaTag('twitter:card', 'summary_large_image', true)
  updateMetaTag('twitter:title', twitterTitle || ogTitle || title, true)
  updateMetaTag('twitter:description', twitterDescription || ogDescription || description, true)
  updateMetaTag('twitter:image', twitterImage || ogImage, true)
  updateMetaTag('twitter:site', '@hashtag_generator', true)
  updateMetaTag('twitter:creator', '@hashtag_generator', true)

  // Canonical URL
  if (canonicalUrl) {
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', canonicalUrl)
  }

  // Language attribute
  document.documentElement.setAttribute('lang', lang)
}

/**
 * Generates structured data (JSON-LD) for better SEO
 * @param {Object} structuredData - Structured data configuration
 */
export const addStructuredData = (structuredData) => {
  // Remove existing structured data
  const existingScript = document.querySelector('script[type="application/ld+json"]')
  if (existingScript) {
    existingScript.remove()
  }

  // Add new structured data
  const script = document.createElement('script')
  script.type = 'application/ld+json'
  script.textContent = JSON.stringify(structuredData)
  document.head.appendChild(script)
}

/**
 * Default SEO configurations for different pages
 */
export const seoConfigs = {
  home: {
    title: 'Generador de Hashtags Gratis - Instagram y TikTok | Aumenta tu Alcance',
    description: 'Genera hashtags efectivos para Instagram y TikTok gratis. Mejora tu alcance, engagement y visibilidad en redes sociales con nuestro generador inteligente de hashtags.',
    keywords: 'generador hashtags, hashtags instagram, hashtags tiktok, hashtags gratis, redes sociales, marketing digital, engagement, alcance, viral, trending',
    ogTitle: 'Generador de Hashtags Gratis - Mejora tu Alcance en Redes Sociales',
    ogDescription: 'Herramienta gratuita para generar hashtags efectivos para Instagram y TikTok. Aumenta tu visibilidad y engagement con hashtags optimizados.',
    ogImage: '/og-image-home.jpg',
    author: 'Generador de Hashtags',
    canonicalUrl: window.location.origin + '/'
  },
  generator: {
    title: 'Generador de Hashtags - Crea Hashtags Efectivos para Instagram y TikTok',
    description: 'Genera hashtags personalizados y efectivos para tus publicaciones de Instagram y TikTok. Herramienta gratuita con hashtags trending y de nicho.',
    keywords: 'generar hashtags, hashtags personalizados, hashtags trending, hashtags nicho, instagram hashtags, tiktok hashtags, herramienta hashtags',
    ogTitle: 'Generador de Hashtags - Herramienta Gratuita',
    ogDescription: 'Crea hashtags efectivos para Instagram y TikTok. Genera hashtags trending, de nicho y personalizados para maximizar tu alcance.',
    ogImage: '/og-image-generator.jpg',
    author: 'Generador de Hashtags',
    canonicalUrl: window.location.origin + '/generador'
  },
  tips: {
    title: 'Consejos y Estrategias de Hashtags - Guía Completa para Instagram y TikTok',
    description: 'Aprende las mejores estrategias y consejos para usar hashtags en Instagram y TikTok. Guía completa para maximizar tu alcance y engagement.',
    keywords: 'consejos hashtags, estrategias hashtags, como usar hashtags, hashtags instagram tips, hashtags tiktok consejos, marketing redes sociales',
    ogTitle: 'Consejos y Estrategias de Hashtags - Guía Completa',
    ogDescription: 'Descubre las mejores prácticas y estrategias para usar hashtags efectivamente en Instagram y TikTok. Consejos de expertos.',
    ogImage: '/og-image-tips.jpg',
    author: 'Generador de Hashtags',
    canonicalUrl: window.location.origin + '/consejos'
  }
}

/**
 * Structured data templates
 */
export const structuredDataTemplates = {
  website: {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    'name': 'Generador de Hashtags',
    'description': 'Herramienta gratuita para generar hashtags efectivos para Instagram y TikTok',
    'url': window.location.origin,
    'potentialAction': {
      '@type': 'SearchAction',
      'target': {
        '@type': 'EntryPoint',
        'urlTemplate': window.location.origin + '/generador?q={search_term_string}'
      },
      'query-input': 'required name=search_term_string'
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'Generador de Hashtags',
      'url': window.location.origin
    }
  },
  webApplication: {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    'name': 'Generador de Hashtags',
    'description': 'Aplicación web gratuita para generar hashtags efectivos para Instagram y TikTok',
    'url': window.location.origin + '/generador',
    'applicationCategory': 'BusinessApplication',
    'operatingSystem': 'Web Browser',
    'offers': {
      '@type': 'Offer',
      'price': '0',
      'priceCurrency': 'USD'
    },
    'featureList': [
      'Generación de hashtags para Instagram',
      'Generación de hashtags para TikTok',
      'Hashtags trending y de nicho',
      'Consejos y estrategias',
      'Herramienta gratuita'
    ]
  },
  howTo: {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    'name': 'Cómo usar hashtags efectivamente en Instagram y TikTok',
    'description': 'Guía paso a paso para usar hashtags de manera efectiva en redes sociales',
    'image': '/og-image-tips.jpg',
    'step': [
      {
        '@type': 'HowToStep',
        'name': 'Investigar hashtags relevantes',
        'text': 'Busca hashtags relacionados con tu contenido y audiencia objetivo'
      },
      {
        '@type': 'HowToStep',
        'name': 'Mezclar popularidad',
        'text': 'Combina hashtags populares con otros menos competidos para mejor alcance'
      },
      {
        '@type': 'HowToStep',
        'name': 'Analizar rendimiento',
        'text': 'Revisa qué hashtags generan más engagement y ajusta tu estrategia'
      }
    ]
  }
}

/**
 * Generate sitemap data
 */
export const generateSitemap = () => {
  const baseUrl = window.location.origin
  const pages = [
    { url: baseUrl + '/', priority: '1.0', changefreq: 'weekly' },
    { url: baseUrl + '/generador', priority: '0.9', changefreq: 'daily' },
    { url: baseUrl + '/consejos', priority: '0.8', changefreq: 'monthly' }
  ]
  
  return pages
}