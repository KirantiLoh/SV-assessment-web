export interface Article {
    id: string | number;
    title: string;
    content: string;
    category: string;
    status: 'published' | 'draft' | 'trashed';
}

export interface ArticleFormData {
    title: string;
    content: string;
    category: string;
    status: 'published' | 'draft' | 'trashed';
}

export interface ApiResponse<T> {
    data: T;
    meta?: {
        totalPages: number;
        currentPage: number;
        totalItems: number;
    };
}