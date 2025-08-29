import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  Hash, 
  TrendingUp, 
  Target, 
  Zap, 
  Instagram, 
  Play,
  ArrowRight,
  CheckCircle,
  Star,
  Users,
  BarChart3,
  ExternalLink,
  BookOpen,
  Copy
} from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'
import { updateSEO, addStructuredData, seoConfigs, structuredDataTemplates } from '../utils/seo'

const features = [
  {
    icon: Hash,
    title: 'Hashtags Inteligentes',
    description: 'Genera hashtags relevantes y populares basados en tu contenido y nicho específico.',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: TrendingUp,
    title: 'Tendencias Actuales',
    description: 'Mantente al día con los hashtags más trending del momento en Instagram y TikTok.',
    color: 'from-green-500 to-green-600'
  },
  {
    icon: Copy,
    title: 'Copia Rápida',
    description: 'Copia todos los hashtags con un solo clic y pégalos directamente en tus publicaciones.',
    color: 'from-purple-500 to-purple-600'
  },
  {
    icon: Zap,
    title: 'Resultados Instantáneos',
    description: 'Obtén hashtags optimizados en segundos, sin esperas ni complicaciones.',
    color: 'from-orange-500 to-orange-600'
  }
]

const platforms = [
  {
    name: 'Instagram',
    icon: Instagram,
    description: 'Optimizado para Instagram con hashtags que aumentan tu alcance y engagement.',
    color: 'from-purple-500 to-pink-500'
  },
  {
    name: 'TikTok',
    icon: Play,
    description: 'Hashtags trending para TikTok que te ayudan a llegar al For You Page.',
    color: 'from-black to-gray-700'
  }
]

const benefits = [
  'Aumenta tu alcance orgánico',
  'Mejora el engagement de tus posts',
  'Atrae seguidores de calidad',
  'Optimiza tu estrategia de contenido',
  'Ahorra tiempo en investigación',
  'Mantente relevante con las tendencias'
]

export default function Home() {
  useEffect(() => {
    // Comprehensive SEO optimization
    updateSEO(seoConfigs.home)
    
    // Add structured data for better search engine understanding
    addStructuredData(structuredDataTemplates.website)
    
    // Add additional structured data for the homepage
    const homepageStructuredData = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      'name': 'Generador de Hashtags',
      'description': 'Herramienta gratuita para generar hashtags efectivos para Instagram y TikTok',
      'url': window.location.origin,
      'logo': window.location.origin + '/logo.png',
      'sameAs': [
        'https://www.instagram.com/hashtag_generator',
        'https://www.tiktok.com/@hashtag_generator',
        'https://twitter.com/hashtag_generator'
      ],
      'contactPoint': {
        '@type': 'ContactPoint',
        'contactType': 'customer service',
        'availableLanguage': ['Spanish', 'English']
      },
      'areaServed': 'Worldwide',
      'serviceType': 'Social Media Marketing Tools'
    }
    
    // Add organization structured data
    const orgScript = document.createElement('script')
    orgScript.type = 'application/ld+json'
    orgScript.textContent = JSON.stringify(homepageStructuredData)
    document.head.appendChild(orgScript)
    
    return () => {
      // Cleanup structured data scripts on unmount
      const scripts = document.querySelectorAll('script[type="application/ld+json"]')
      scripts.forEach(script => script.remove())
    }
  }, [])

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 md:py-24">
        <div className="container relative">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-8 flex justify-center">
              <div className="relative rounded-full bg-gradient-to-r from-blue-500 to-purple-600 p-3">
                <Hash className="h-8 w-8 text-white" />
              </div>
            </div>
            
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Genera{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Hashtags Perfectos
              </span>
              {' '}para tus Redes Sociales
            </h1>
            
            <p className="mb-8 text-xl text-gray-600 sm:text-2xl">
              Aumenta tu alcance en Instagram y TikTok con hashtags inteligentes y trending. 
              <strong className="text-gray-900">100% gratis</strong> y fácil de usar.
            </p>
            
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link to="/generador">
                <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  <Hash className="mr-2 h-5 w-5" />
                  Generar Hashtags Gratis
                </Button>
              </Link>
              <Link to="/consejos">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Ver Consejos
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              ¿Por qué elegir nuestro generador?
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Herramientas poderosas para maximizar tu presencia en redes sociales
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className="card-hover border-0 shadow-lg">
                  <CardHeader className="text-center">
                    <div className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r ${feature.color}`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="bg-gray-50 py-12 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Optimizado para todas las plataformas
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Hashtags específicos para cada red social
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2">
            {platforms.map((platform, index) => {
              const Icon = platform.icon
              return (
                <Card key={index} className="card-hover border-0 shadow-lg">
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r ${platform.color}`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <CardTitle className="text-2xl">{platform.name}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {platform.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Beneficios que obtendrás
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Transforma tu estrategia de redes sociales
              </p>
            </div>
            
            <div className="grid gap-4 md:grid-cols-2">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Resources */}
      <section className="py-12 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Recursos Confiables para Creadores
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Aprende de los mejores en marketing digital y redes sociales
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card className="card-hover border-0 shadow-lg">
              <CardContent className="py-6 text-center">
                <BookOpen className="h-8 w-8 text-blue-500 mx-auto mb-3" />
                <CardTitle className="text-lg mb-2">Neil Patel Blog</CardTitle>
                <CardDescription className="mb-3">Estrategias de marketing digital</CardDescription>
                <a 
                  href="https://neilpatel.com/blog/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  Leer Artículos
                  <ExternalLink className="h-3 w-3 ml-1" />
                </a>
              </CardContent>
            </Card>

            <Card className="card-hover border-0 shadow-lg">
              <CardContent className="py-6 text-center">
                <Users className="h-8 w-8 text-green-500 mx-auto mb-3" />
                <CardTitle className="text-lg mb-2">HubSpot Academy</CardTitle>
                <CardDescription className="mb-3">Cursos gratuitos de marketing</CardDescription>
                <a 
                  href="https://academy.hubspot.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  Ver Cursos
                  <ExternalLink className="h-3 w-3 ml-1" />
                </a>
              </CardContent>
            </Card>

            <Card className="card-hover border-0 shadow-lg">
              <CardContent className="py-6 text-center">
                <TrendingUp className="h-8 w-8 text-purple-500 mx-auto mb-3" />
                <CardTitle className="text-lg mb-2">Moz Blog</CardTitle>
                <CardDescription className="mb-3">SEO y marketing de contenidos</CardDescription>
                <a 
                  href="https://moz.com/blog" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  Explorar SEO
                  <ExternalLink className="h-3 w-3 ml-1" />
                </a>
              </CardContent>
            </Card>

            <Card className="card-hover border-0 shadow-lg">
              <CardContent className="py-6 text-center">
                <Hash className="h-8 w-8 text-orange-500 mx-auto mb-3" />
                <CardTitle className="text-lg mb-2">Content Marketing Institute</CardTitle>
                <CardDescription className="mb-3">Estrategias de contenido</CardDescription>
                <a 
                  href="https://contentmarketinginstitute.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  Aprender Más
                  <ExternalLink className="h-3 w-3 ml-1" />
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-12 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              ¿Listo para hacer crecer tus redes sociales?
            </h2>
            <p className="mt-4 text-xl text-blue-100">
              Comienza a generar hashtags efectivos ahora mismo. Es gratis y no requiere registro.
            </p>
            <div className="mt-8">
              <Link to="/generador">
                <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                  <Hash className="mr-2 h-5 w-5" />
                  Empezar Ahora
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}