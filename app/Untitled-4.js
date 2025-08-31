import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    id: 1,
    title: "UI/UX",
    subtitle: "UI/UX",
    description: "We design bold interfaces that get users excited. Simple, clean, and always user-friendly.",
    icon: (
      <div className="w-16 h-16 mb-4">
        <svg viewBox="0 0 64 64" className="w-full h-full">
          <path d="M8 8 L32 8 L32 32 L8 32 Z" fill="black" />
          <path d="M32 8 L56 8 L56 32 L32 32 Z" fill="black" />
          <path d="M8 32 L32 32 L32 56 L8 56 Z" fill="black" />
          <circle cx="44" cy="44" r="12" fill="black" />
        </svg>
      </div>
    ),
  },
  {
    id: 2,
    title: "WEB",
    subtitle: "WEB/APP DEVELOPMENT",
    description: "Clean code. Sharp design. Flawless browsing experience. Built to last.",
    icon: (
      <div className="w-16 h-16 mb-4 flex flex-col items-center justify-center space-y-1">
        <div className="w-12 h-3 bg-black rounded-full"></div>
        <div className="w-10 h-3 bg-black rounded-full"></div>
        <div className="w-12 h-3 bg-black rounded-full"></div>
        <div className="w-8 h-3 bg-black rounded-full"></div>
      </div>
    ),
  },
  {
    id: 3,
    title: "ERP",
    subtitle: "CUSTOM ERP",
    description: "Smart business systems that actually make sense. Streamlined processes that make life easier.",
    icon: (
      <div className="w-16 h-16 mb-4 flex items-center justify-center">
        <div className="grid grid-cols-2 gap-2">
          <div className="w-6 h-6 border-2 border-black flex items-center justify-center">
            <div className="w-2 h-2 bg-black transform rotate-45"></div>
          </div>
          <div className="w-6 h-6 border-2 border-black flex items-center justify-center">
            <div className="w-2 h-2 bg-black transform -rotate-45"></div>
          </div>
          <div className="w-6 h-6 border-2 border-black flex items-center justify-center">
            <div className="w-2 h-2 bg-black transform -rotate-45"></div>
          </div>
          <div className="w-6 h-6 border-2 border-black flex items-center justify-center">
            <div className="w-2 h-2 bg-black transform rotate-45"></div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "SEO",
    subtitle: "SEO",
    description: "Get found online. We do more than just rankings - we build long-term organic growth.",
    icon: (
      <div className="w-16 h-16 mb-4 flex items-center justify-center">
        <div className="relative">
          <div className="w-12 h-12 border-4 border-black rounded-full"></div>
          <div className="absolute inset-2 w-8 h-8 border-2 border-black rounded-full"></div>
          <div className="absolute inset-4 w-4 h-4 bg-black rounded-full"></div>
        </div>
      </div>
    ),
  },
]

export function ServicesGrid() {
  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">What We Do?</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {services.map((service) => (
          <Card
            key={service.id}
            className="border-2 border-black bg-white hover:shadow-lg transition-shadow duration-300"
          >
            <CardContent className="p-6 md:p-8">
              <div className="flex flex-col">
                {service.icon}

                <h3 className="text-3xl md:text-4xl font-bold text-black mb-2">{service.title}</h3>

                <h4 className="text-sm font-semibold text-black mb-4 tracking-wide">{service.subtitle}</h4>

                <p className="text-sm text-gray-700 leading-relaxed">{service.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
