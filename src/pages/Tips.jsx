import React, { useEffect } from 'react'
import { 
  Lightbulb, 
  TrendingUp, 
  Clock, 
  Target, 
  Users, 
  BarChart3,
  Instagram,
  Play,
  CheckCircle,
  AlertTriangle,
  ExternalLink,
  BookOpen
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { updateSEO, addStructuredData, seoConfigs, structuredDataTemplates } from '../utils/seo'

const tips = [
  {
    icon: Target,
    title: 'Usa Hashtags Específicos',
    description: 'Los hashtags muy específicos tienen menos competencia y mayor engagement.',
    example: 'En lugar de #comida, usa #comidamexicana o #recetasfaciles',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: TrendingUp,
    title: 'Mezcla Popularidad',
    description: 'Combina hashtags populares con otros menos competidos.',
    example: '50% populares (#viral, #trending) + 50% nicho (#foodiemadrid)',
    color: 'from-green-500 to-green-600'
  },
  {
    icon: Clock,
    title: 'Publica en Horarios Óptimos',
    description: 'El timing es clave para maximizar el alcance de tus hashtags.',
    example: 'Instagram: 6-9am y 7-9pm / TikTok: 6-10am y 7-9pm',
    color: 'from-purple-500 to-purple-600'
  },
  {
    icon: Users,
    title: 'Investiga a tu Audiencia',
    description: 'Usa hashtags que tu audiencia objetivo realmente busca.',
    example: 'Analiza qué hashtags usan tus competidores exitosos',
    color: 'from-orange-500 to-orange-600'
  },
  {
    icon: BarChart3,
    title: 'Analiza el Rendimiento',
    description: 'Revisa qué hashtags generan más alcance y engagement.',
    example: 'Usa Instagram Insights y TikTok Analytics',
    color: 'from-red-500 to-red-600'
  },
  {
    icon: CheckCircle,
    title: 'Mantén Consistencia',
    description: 'Usa un conjunto base de hashtags de marca en todas tus publicaciones.',
    example: 'Crea 3-5 hashtags únicos de tu marca o negocio',
    color: 'from-teal-500 to-teal-600'
  }
]

const platformStrategies = [
  {
    platform: 'Instagram',
    icon: Instagram,
    color: 'from-purple-500 to-pink-500',
    maxHashtags: 'Hasta 30 hashtags',
    optimal: '5-10 hashtags',
    tips: [
      'Usa hashtags en el primer comentario, no en el caption',
      'Mezcla hashtags de diferentes tamaños de audiencia',
      'Crea hashtags de marca únicos',
      'Evita hashtags spam o irrelevantes'
    ]
  },
  {
    platform: 'TikTok',
    icon: Play,
    color: 'from-black to-gray-700',
    maxHashtags: 'Hasta 100 caracteres',
    optimal: '3-5 hashtags',
    tips: [
      'Usa hashtags trending del momento',
      'Incluye #FYP y #ParaTi siempre',
      'Combina con hashtags de nicho',
      'Participa en challenges populares'
    ]
  }
]

const bestPractices = [
  'Nunca uses más de 30 hashtags en Instagram',
  'Evita hashtags prohibidos que pueden shadowban tu cuenta',
  'Actualiza tus hashtags regularmente según las tendencias',
  'No repitas los mismos hashtags en todas las publicaciones',
  'Investiga hashtags antes de usarlos',
  'Crea tu propia colección de hashtags por categorías'
]

const commonMistakes = [
  {
    mistake: 'Usar hashtags irrelevantes',
    solution: 'Solo usa hashtags relacionados con tu contenido'
  },
  {
    mistake: 'Repetir siempre los mismos hashtags',
    solution: 'Varía tus hashtags en cada publicación'
  },
  {
    mistake: 'Usar solo hashtags muy populares',
    solution: 'Mezcla hashtags populares con nichos específicos'
  },
  {
    mistake: 'No investigar antes de usar',
    solution: 'Revisa qué tipo de contenido aparece con cada hashtag'
  }
]

export default function Tips() {
  useEffect(() => {
    // SEO optimization
    updateSEO(seoConfigs.tips);
    
    // Add structured data for How-To guide
    const howToData = {
      ...structuredDataTemplates.howTo,
      name: 'Cómo usar hashtags efectivamente en redes sociales',
      description: 'Guía completa con consejos y estrategias para maximizar el impacto de tus hashtags en Instagram y TikTok',
      step: [
        {
          '@type': 'HowToStep',
          name: 'Investigar hashtags relevantes',
          text: 'Utiliza herramientas de análisis para encontrar hashtags populares en tu nicho'
        },
        {
          '@type': 'HowToStep', 
          name: 'Mezclar hashtags populares y específicos',
          text: 'Combina hashtags con alto volumen y hashtags de nicho para mejor alcance'
        },
        {
          '@type': 'HowToStep',
          name: 'Analizar el rendimiento',
          text: 'Monitorea qué hashtags generan más engagement y ajusta tu estrategia'
        }
      ]
    };
    
    const scriptId = addStructuredData(howToData, 'tips-howto');
    
    return () => {
      const script = document.getElementById(scriptId);
      if (script) {
        script.remove();
      }
    };
  }, [])

  return (
    <div className="container py-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="mb-4 flex justify-center">
            <div className="relative rounded-full bg-gradient-to-r from-orange-500 to-red-600 p-3">
              <Lightbulb className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl mb-4">
            Consejos y{' '}
            <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Estrategias
            </span>
          </h1>
          <p className="text-xl text-gray-600">
            Aprende las mejores prácticas para maximizar el alcance de tus hashtags
          </p>
        </div>

        {/* Tips Grid */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Consejos Esenciales
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tips.map((tip, index) => {
              const Icon = tip.icon
              return (
                <Card key={index} className="card-hover border-0 shadow-lg">
                  <CardHeader>
                    <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r ${tip.color}`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-xl">{tip.title}</CardTitle>
                    <CardDescription>{tip.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="rounded-lg bg-gray-50 p-3">
                      <p className="text-sm text-gray-700">
                        <strong>Ejemplo:</strong> {tip.example}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </section>

        {/* Platform Strategies */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Estrategias por Plataforma
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            {platformStrategies.map((strategy, index) => {
              const Icon = strategy.icon
              return (
                <Card key={index} className="card-hover border-0 shadow-lg">
                  <CardHeader>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r ${strategy.color}`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl">{strategy.platform}</CardTitle>
                        <div className="flex gap-2 mt-2">
                          <Badge variant="outline">{strategy.maxHashtags}</Badge>
                          <Badge variant="secondary">{strategy.optimal}</Badge>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {strategy.tips.map((tip, tipIndex) => (
                        <li key={tipIndex} className="flex items-start space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </section>

        {/* Best Practices */}
        <section className="mb-16">
          <div className="grid gap-8 md:grid-cols-2">
            {/* Do's */}
            <Card className="border-green-200 bg-green-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-800">
                  <CheckCircle className="h-5 w-5" />
                  Mejores Prácticas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {bestPractices.map((practice, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-green-800">{practice}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Don'ts */}
            <Card className="border-red-200 bg-red-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-800">
                  <AlertTriangle className="h-5 w-5" />
                  Errores Comunes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {commonMistakes.map((item, index) => (
                    <div key={index} className="border-l-4 border-red-300 pl-4">
                      <p className="text-sm font-medium text-red-800 mb-1">
                        ❌ {item.mistake}
                      </p>
                      <p className="text-sm text-red-700">
                        ✅ {item.solution}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Educational Resources & Backlinks */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Recursos Educativos Recomendados
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="card-hover border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <BookOpen className="h-5 w-5 text-blue-500" />
                  <CardTitle className="text-lg">Social Media Examiner</CardTitle>
                </div>
                <CardDescription>
                  Artículos y guías expertas sobre marketing en redes sociales
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a 
                  href="https://www.socialmediaexaminer.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                >
                  Explorar Recursos
                  <ExternalLink className="h-4 w-4 ml-1" />
                </a>
              </CardContent>
            </Card>

            <Card className="card-hover border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                  <CardTitle className="text-lg">Hootsuite Blog</CardTitle>
                </div>
                <CardDescription>
                  Estrategias y tendencias actualizadas de redes sociales
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a 
                  href="https://blog.hootsuite.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                >
                  Leer Blog
                  <ExternalLink className="h-4 w-4 ml-1" />
                </a>
              </CardContent>
            </Card>

            <Card className="card-hover border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <Target className="h-5 w-5 text-purple-500" />
                  <CardTitle className="text-lg">All Hashtag</CardTitle>
                </div>
                <CardDescription>
                  Generador y analizador de hashtags para múltiples plataformas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a 
                  href="https://www.all-hashtag.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                >
                  Usar Herramienta
                  <ExternalLink className="h-4 w-4 ml-1" />
                </a>
              </CardContent>
            </Card>

            <Card className="card-hover border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <Instagram className="h-5 w-5 text-pink-500" />
                  <CardTitle className="text-lg">Creator Studio</CardTitle>
                </div>
                <CardDescription>
                  Herramientas oficiales de Meta para creadores de contenido
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a 
                  href="https://creators.facebook.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                >
                  Acceder a Creator Studio
                  <ExternalLink className="h-4 w-4 ml-1" />
                </a>
              </CardContent>
            </Card>

            <Card className="card-hover border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <Play className="h-5 w-5 text-black" />
                  <CardTitle className="text-lg">TikTok Creator Portal</CardTitle>
                </div>
                <CardDescription>
                  Recursos oficiales y mejores prácticas para TikTok
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a 
                  href="https://www.tiktok.com/creators/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                >
                  Visitar Portal
                  <ExternalLink className="h-4 w-4 ml-1" />
                </a>
              </CardContent>
            </Card>

            <Card className="card-hover border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <BarChart3 className="h-5 w-5 text-red-500" />
                  <CardTitle className="text-lg">Buffer Blog</CardTitle>
                </div>
                <CardDescription>
                  Guías de marketing digital y análisis de redes sociales
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a 
                  href="https://buffer.com/library/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                >
                  Explorar Biblioteca
                  <ExternalLink className="h-4 w-4 ml-1" />
                </a>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-0 text-white">
            <CardContent className="py-12">
              <h2 className="text-3xl font-bold mb-4">
                ¿Listo para aplicar estos consejos?
              </h2>
              <p className="text-xl text-blue-100 mb-6">
                Usa nuestro generador para crear hashtags optimizados siguiendo estas mejores prácticas.
              </p>
              <a 
                href="/generador" 
                className="inline-flex items-center justify-center rounded-md bg-white text-blue-600 hover:bg-gray-100 font-medium px-6 py-3 transition-colors"
              >
                Generar Hashtags Ahora
              </a>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}