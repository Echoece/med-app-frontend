export interface ErrorDetailDTO {
    fieldName?: string;
    value?: string;
    message?: string;
}

export interface ErrorDTO {
    name?: string;
    statusCode?: number;
    message?: string;
    stackTrace?: string;
    details?: ErrorDetailDTO[];
}

export interface PaginationMetadata {
    page: number;
    size: number;
    totalElements: number;
    totalPages: number;
}

export interface ApiResponse<T> {
    timestamp?: string;
    status: number;
    message: string;
    data?: T;
    error?: ErrorDTO;
    metadata?: PaginationMetadata | any;
    paginated?: boolean;
}

export interface Page<T> {
    content: T[];
    totalPages: number;
    totalElements: number;
    size: number;
    number: number; // current page number (zero-based)
    numberOfElements: number;
    first: boolean;
    last: boolean;
    empty: boolean;
    sort: Sort;
    pageable: Pageable;
}

export interface Sort {
    empty: boolean;
    unsorted: boolean;
    sorted: boolean;
}

export interface Pageable {
    pageNumber: number;
    pageSize: number;
    offset: number;
    paged: boolean;
    unpaged: boolean;
    sort: Sort;
}

