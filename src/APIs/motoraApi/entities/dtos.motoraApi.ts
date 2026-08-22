export type ErrorMotoraApi = {
    status: number,
    message: string
    details?: string | null
}


export type PagedResponse<T> = {
    data: T[]
    totalRecords: number
    currentPage: number,
    totalPages: number
}
