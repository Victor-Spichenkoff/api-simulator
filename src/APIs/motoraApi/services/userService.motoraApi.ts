import type {ErrorMotoraApi, PagedResponse} from "../entities/dtos.motoraApi.js";
import {
    type CreateUserMotoraApi,
    UserFactoryMotoraApi,
    type UserResponseMotoraApi
} from "../entities/user.motoraApi.js";
import {generateGuid} from "../../../common/data/generateGuid.js";
import type {Guid} from "../../../types/guid.js";

const get = (page?: number, search?: string) => {
    const maxSize = 5

    const pagedResponse: PagedResponse<UserResponseMotoraApi> = {
        data: [
            UserFactoryMotoraApi(),
            UserFactoryMotoraApi(),
            UserFactoryMotoraApi(),
            UserFactoryMotoraApi()
        ],
        totalRecords: 20,
        currentPage: Number(page) <=5 ? Number(page) : maxSize,
        totalPages: maxSize
    }

    if(search) {
        pagedResponse.data.splice(0, 2)
        if (pagedResponse.data[0])
            pagedResponse.data[0].name += ` ${search}`

        if (pagedResponse.data[1])
            pagedResponse.data[1].name += ` ${search}`

        pagedResponse.totalRecords -= 2
    }

    if(page && page > maxSize)
        pagedResponse.data = []

    return pagedResponse
}


const getById = (id?: Guid) => {
    const user = UserFactoryMotoraApi()
    user.id = String(id ?? "3fa85f64-5717-4562-b3fc-2c963f66afa6")
    return user
}


const post = (user: CreateUserMotoraApi, isError?: boolean, ) => {
    if (isError) {
        const errorResponse: ErrorMotoraApi = {
            status: 400,
            message: "Usuário já existente",
            details: null,

        }
        return errorResponse
    }

    const final: UserResponseMotoraApi = {...user as any}
    final.id = generateGuid()
    final.isDeleted = false
    final.createdAt = "12:32:17 21/03/2026"
    return final
}


export const userServiceMotoraApi = {
    get, post, getById
}
