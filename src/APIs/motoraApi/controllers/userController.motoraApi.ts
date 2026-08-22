import {Body, Controller, Get, Post, Query, Route, Tags} from "tsoa";
import {userServiceMotoraApi} from "../services/userService.motoraApi.js";
import type {ErrorMotoraApi, PagedResponse} from "../entities/dtos.motoraApi.js";
import type {CreateUserMotoraApi, UserResponseMotoraApi} from "../entities/user.motoraApi.js";
import type {Guid} from "../../../types/guid.js";


@Route("motoraApi/api/users")
@Tags('MotoraApi')
export class UserControllerMotoraApi extends Controller {
    @Get("/")
    public async getUsers(
        @Query("page") page: number = 1,
        @Query("search") search?: string
    ): Promise<PagedResponse<UserResponseMotoraApi>> {
        return userServiceMotoraApi.get(page, search)
    }

    @Get("/{id}")
    public async getUserById(
        id: Guid,
    ): Promise<UserResponseMotoraApi> {
        return userServiceMotoraApi.getById(id)
    }


    @Post("/")
    public async createUser(
        @Body() body: CreateUserMotoraApi,
        @Query("vss_isError") isError?: boolean,
    ): Promise<UserResponseMotoraApi |  ErrorMotoraApi> {
        if (isError)
            this.setStatus(400);
        return userServiceMotoraApi.post(body, isError)
    }
}
