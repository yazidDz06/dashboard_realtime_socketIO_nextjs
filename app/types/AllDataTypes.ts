interface User {
    id: number
    name: string
    email: string
    role: string
    createdAt: string 
}

interface Film {
    id: number
    titre: string
    description: string
    year: number
    thumbnailUrl: string | null
    price: number // en centimes
    currency: string
    isPublished: boolean
    authorId: number | null
    author?: User // optionnel si inclus dans la réponse
    createdAt: string 
}

interface Purchase {
    id: number
    userId: number
    filmId: number
    stripeSessionId: string
    stripePaymentId: string | null
    status: PaymentStatus
    user?: User // optionnel si inclus dans la réponse
    film?: Film // optionnel si inclus dans la réponse
    createdAt: string // ISO date string
}

enum PaymentStatus {
    PENDING = "PENDING",
    PAID = "PAID",
    FAILED = "FAILED"
}

// Types utiles pour les formulaires et DTOs
interface CreateFilmDto {
    titre: string
    description: string
    year: number
    thumbnailUrl?: string
    price: number
    currency?: string
    stripePriceId?: string
}

interface CreatePurchaseDto {
    filmId: number
}

interface LoginDto {
    email: string
    password: string
}

interface RegisterDto {
    email: string
    name: string
    password: string
}