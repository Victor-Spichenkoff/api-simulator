import {getRandomItemInArray} from "../../../common/helpers/getRandomItemInArray.js";
import {validFullNames} from "../../../common/data/names.js";
import {validEmails} from "../../../common/data/emails.js";


export type UserResponseExample = {
    id: number
    name: string,
    email: string,
}


export interface CreateUserExample {
    name: string
    email: string
    password: string
}

export const UserFactoryExample = (): UserResponseExample => {
    return {
        id: Math.floor(Math.random() * 1000),
        name: getRandomItemInArray(validFullNames),
        email: getRandomItemInArray(validEmails),
    }
}
