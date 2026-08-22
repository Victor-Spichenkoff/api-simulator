import type {NextFunction, Request, Response} from 'express';
import {sleep} from "../helpers/time.js";


export const globalMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    if(req.query["vss_delay"] != undefined) {
        await sleep(Number(req.query["vss_delay"]))
    }

    next()
}
