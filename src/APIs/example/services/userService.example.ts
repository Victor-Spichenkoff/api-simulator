import type {ErrorExample} from "../entities/dtos.example.js";
import {
    type CreateUserExample, UserFactoryExample, type UserResponseExample,
} from "../entities/user.example.js";


const getById = (id?: number) => {
    const user = UserFactoryExample()
    user.id = Number(id)
    return user
}


const post = (user: CreateUserExample, isError?: boolean, ) => {
    if (isError) {
        const errorResponse: ErrorExample = {
            status: 400,
            message: "Usuário já existente",

        }
        return errorResponse
    }

    const final: UserResponseExample = {...user as any}
    final.id = Math.floor(Math.random() * 1000)

    return final
}


export const userServiceExample = {
    post,
    getById
}
