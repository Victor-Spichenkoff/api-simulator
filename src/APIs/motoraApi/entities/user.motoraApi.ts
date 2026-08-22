import {getRandomItemInArray} from "../../../common/helpers/getRandomItemInArray.js";
import {validCpf} from "../../../common/data/cpf.js";
import {validFullNames} from "../../../common/data/names.js";
import {validEmails} from "../../../common/data/emails.js";
import type {Guid} from "../../../types/guid.js";
import {generateGuid} from "../../../common/data/generateGuid.js";


export type UserResponseMotoraApi = {
    id: Guid
    name: string,
    email: string,
    cpf: string,
    profile: string,
    // vem como string para estar formatado
    createdAt: string,
    isDeleted: boolean
}


export interface CreateUserMotoraApi {
    name: string
    email: string
    cpf: string
    profile: string
}

export const UserFactoryMotoraApi = (): UserResponseMotoraApi => {
    return {
        id: generateGuid(),
        name: getRandomItemInArray(validFullNames),
        cpf: getRandomItemInArray(validCpf),
        email: getRandomItemInArray(validEmails),
        profile: "Administrador",
        createdAt: "14:21:10 01/04/2026",
        isDeleted: false,
    }
}
