export interface Ad {
    id: number;
    title: string;
    price: number;
    category: string;
    createdAt: string;
    images?: string[];
    description?: string;
    characteristics?: Record<string, any>;
    seller?: {
        name: string;
        rating?: number;
        totalAds?: number;
        // TODO: переименовать в registeredAt
        registrationDate?: string;
    };
    moderationHistory?: Array<{
        id: number;
        moderatorName: string;
        timestamp: string;
        action: string;
        reason?: string;
        comment?: string;
    }>;
}

export interface Pagination {
    totalItems: number;
    totalPages: number;
}

export interface AdsResponse {
    ads: Ad[];
    pagination: Pagination;
}