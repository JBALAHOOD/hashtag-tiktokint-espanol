import React, { useState, useEffect } from 'react'
import { Hash, Copy, Loader2, CheckCircle, Instagram, Play, Lightbulb, ExternalLink, Sparkles, TrendingUp } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { copyToClipboard, showToast } from '../utils'
import { updateSEO, addStructuredData, seoConfigs, structuredDataTemplates } from '../utils/seo'

const hashtagSuffixes = [
  'life', '2025', 'trend', 'style', 'love', 'world', 'daily', 'time',
  'moment', 'vibe', 'goals', 'mood', 'inspiration', 'passion', 'journey',
  'experience', 'adventure', 'memories', 'dream', 'story', 'amazing',
  'perfect', 'beautiful', 'awesome', 'cool', 'best', 'top', 'new'
]

const relatedWords = {
  viajes: ['aventura', 'destino', 'turismo', 'vacaciones', 'explorar', 'mundo', 'paisaje', 'cultura'],
  moda: ['estilo', 'outfit', 'tendencia', 'fashion', 'look', 'elegancia', 'diseño', 'belleza'],
  comida: ['cocina', 'receta', 'sabor', 'gastronomia', 'delicioso', 'chef', 'restaurante', 'foodie'],
  fitness: ['ejercicio', 'gym', 'salud', 'deporte', 'entrenamiento', 'muscle', 'cardio', 'wellness'],
  arte: ['diseño', 'creativo', 'pintura', 'dibujo', 'artista', 'color', 'inspiracion', 'cultura'],
  musica: ['song', 'ritmo', 'melodia', 'concierto', 'artista', 'banda', 'festival', 'sound'],
  tecnologia: ['tech', 'digital', 'innovation', 'futuro', 'gadget', 'app', 'desarrollo', 'coding'],
  naturaleza: ['verde', 'bosque', 'montaña', 'mar', 'cielo', 'paisaje', 'animal', 'planeta']
}

const popularHashtags = {
  general: ['viral', 'trending', 'fyp', 'parati', 'love', 'instagood', 'photooftheday', 'beautiful'],
  instagram: ['instagram', 'insta', 'ig', 'instadaily', 'instalike', 'instamood', 'instapic', 'instagramers'],
  tiktok: ['tiktok', 'fyp', 'parati', 'viral', 'trending', 'foryou', 'foryoupage', 'tiktokers']
}

export default function Generator() {
  const [keyword, setKeyword] = useState('')
  const [hashtags, setHashtags] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    // Comprehensive SEO optimization
    updateSEO(seoConfigs.generator)
    
    // Add structured data for the web application
    addStructuredData(structuredDataTemplates.webApplication)
    
    return () => {
      // Cleanup structured data scripts on unmount
      const scripts = document.querySelectorAll('script[type="application/ld+json"]')
      scripts.forEach(script => script.remove())
    }
  }, [])

  const generateHashtags = async () => {
    if (!keyword.trim()) {
      showToast('Por favor ingresa una palabra clave', 'error')
      return
    }

    setIsGenerating(true)
    
    // Simulate API delay for better UX
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const baseKeyword = keyword.toLowerCase().trim()
    const generated = new Set()
    
    // Add base keyword
    generated.add(`#${baseKeyword}`)
    
    // Add variations with suffixes
    hashtagSuffixes.forEach(suffix => {
      generated.add(`#${baseKeyword}${suffix}`)
      if (Math.random() > 0.7) {
        generated.add(`#${suffix}${baseKeyword}`)
      }
    })
    
    // Add related words if keyword matches a category
    Object.keys(relatedWords).forEach(category => {
      if (baseKeyword.includes(category) || category.includes(baseKeyword)) {
        relatedWords[category].forEach(word => {
          generated.add(`#${word}`)
          generated.add(`#${baseKeyword}${word}`)
        })
      }
    })
    
    // Add popular hashtags
    popularHashtags.general.forEach(tag => generated.add(`#${tag}`))
    popularHashtags.instagram.slice(0, 4).forEach(tag => generated.add(`#${tag}`))
    popularHashtags.tiktok.slice(0, 4).forEach(tag => generated.add(`#${tag}`))
    
    // Convert to array and limit to 30
    const hashtagArray = Array.from(generated).slice(0, 30)
    
    setHashtags(hashtagArray)
    setIsGenerating(false)
    setCopied(false)
  }

  const copyAllHashtags = async () => {
    if (hashtags.length === 0) return
    
    const hashtagText = hashtags.join(' ')
    const success = await copyToClipboard(hashtagText)
    
    if (success) {
      setCopied(true)
      showToast('¡Hashtags copiados al portapapeles!', 'success')
      setTimeout(() => setCopied(false), 3000)
    } else {
      showToast('Error al copiar hashtags', 'error')
    }
  }

  const copyIndividualHashtag = async (hashtag) => {
    const success = await copyToClipboard(hashtag)
    if (success) {
      showToast(`${hashtag} copiado`, 'success')
    } else {
      showToast('Error al copiar hashtag', 'error')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      generateHashtags()
    }
  }

  return (
    <div className="container py-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mb-4 flex justify-center">
            <div className="relative rounded-full bg-gradient-to-r from-blue-500 to-purple-600 p-3">
              <Hash className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl mb-4">
            Generador de{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Hashtags
            </span>
          </h1>
          <p className="text-xl text-gray-600">
            Ingresa una palabra clave y genera hashtags optimizados para Instagram y TikTok
          </p>
        </div>

        {/* Generator Form */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-blue-500" />
              Generar Hashtags
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder="Ej: viajes, moda, comida, fitness..."
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="text-lg"
                  disabled={isGenerating}
                />
              </div>
              <Button 
                onClick={generateHashtags}
                disabled={isGenerating || !keyword.trim()}
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generando...
                  </>
                ) : (
                  <>
                    <Hash className="mr-2 h-4 w-4" />
                    Generar
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        {hashtags.length > 0 && (
          <Card className="animate-fade-in">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                  Hashtags Generados ({hashtags.length})
                </CardTitle>
                <Button
                  onClick={copyAllHashtags}
                  variant={copied ? 'secondary' : 'outline'}
                  className={copied ? 'bg-green-100 text-green-700 border-green-300' : ''}
                >
                  {copied ? (
                    <>
                      <CheckCircle className="mr-2 h-4 w-4" />
                      ¡Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="mr-2 h-4 w-4" />
                      Copiar Todos
                    </>
                  )}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {hashtags.map((hashtag, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition-colors p-2 justify-between"
                    onClick={() => copyIndividualHashtag(hashtag)}
                  >
                    <span className="text-sm">{hashtag}</span>
                    <Copy className="h-3 w-3 ml-1 opacity-50" />
                  </Badge>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">💡 Consejos de uso:</h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• <strong>Instagram:</strong> Usa máximo 30 hashtags por publicación</li>
                  <li>• <strong>TikTok:</strong> Usa 3-5 hashtags relevantes y trending</li>
                  <li>• Mezcla hashtags populares con otros más específicos</li>
                  <li>• Haz clic en cualquier hashtag para copiarlo individualmente</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Empty State */}
        {hashtags.length === 0 && !isGenerating && (
          <Card className="text-center py-12">
            <CardContent>
              <Hash className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                ¡Comienza a generar hashtags!
              </h3>
              <p className="text-gray-600 mb-4">
                Ingresa una palabra clave relacionada con tu contenido y obtén hashtags optimizados al instante.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {['viajes', 'moda', 'comida', 'fitness', 'arte', 'música'].map((suggestion) => (
                  <Badge
                    key={suggestion}
                    variant="outline"
                    className="cursor-pointer hover:bg-blue-50 hover:border-blue-300"
                    onClick={() => setKeyword(suggestion)}
                  >
                    {suggestion}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Backlinks Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Recursos Útiles para Redes Sociales
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="card-hover border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <Instagram className="h-5 w-5 text-pink-500" />
                  <CardTitle className="text-lg">Instagram Business</CardTitle>
                </div>
                <CardDescription>
                  Guías oficiales y mejores prácticas para crecer en Instagram
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a 
                  href="https://business.instagram.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                >
                  Visitar Instagram Business
                  <ExternalLink className="h-4 w-4 ml-1" />
                </a>
              </CardContent>
            </Card>

            <Card className="card-hover border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <Play className="h-5 w-5 text-black" />
                  <CardTitle className="text-lg">TikTok for Business</CardTitle>
                </div>
                <CardDescription>
                  Recursos oficiales para maximizar tu presencia en TikTok
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a 
                  href="https://www.tiktok.com/business/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                >
                  Visitar TikTok Business
                  <ExternalLink className="h-4 w-4 ml-1" />
                </a>
              </CardContent>
            </Card>

            <Card className="card-hover border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <Hash className="h-5 w-5 text-blue-500" />
                  <CardTitle className="text-lg">Hashtagify</CardTitle>
                </div>
                <CardDescription>
                  Herramienta avanzada para análisis y seguimiento de hashtags
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a 
                  href="https://hashtagify.me/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                >
                  Explorar Hashtagify
                  <ExternalLink className="h-4 w-4 ml-1" />
                </a>
              </CardContent>
            </Card>

            <Card className="card-hover border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <Lightbulb className="h-5 w-5 text-yellow-500" />
                  <CardTitle className="text-lg">Later Blog</CardTitle>
                </div>
                <CardDescription>
                  Consejos y estrategias de marketing en redes sociales
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a 
                  href="https://later.com/blog/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                >
                  Leer Blog de Later
                  <ExternalLink className="h-4 w-4 ml-1" />
                </a>
              </CardContent>
            </Card>

            <Card className="card-hover border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <CardTitle className="text-lg">Sprout Social</CardTitle>
                </div>
                <CardDescription>
                  Plataforma completa de gestión de redes sociales
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a 
                  href="https://sproutsocial.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                >
                  Conocer Sprout Social
                  <ExternalLink className="h-4 w-4 ml-1" />
                </a>
              </CardContent>
            </Card>

            <Card className="card-hover border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <Hash className="h-5 w-5 text-purple-500" />
                  <CardTitle className="text-lg">RiteTag</CardTitle>
                </div>
                <CardDescription>
                  Análisis en tiempo real de hashtags y sugerencias
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a 
                  href="https://ritetag.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                >
                  Probar RiteTag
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
                ¿Necesitas más consejos?
              </h2>
              <p className="text-xl text-blue-100 mb-6">
                Descubre estrategias avanzadas para maximizar el impacto de tus hashtags.
              </p>
              <a 
                href="/consejos" 
                className="inline-flex items-center justify-center rounded-md bg-white text-blue-600 hover:bg-gray-100 font-medium px-6 py-3 transition-colors"
              >
                Ver Consejos y Estrategias
              </a>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}