import {Router} from "express";
import {db} from "../../db/in-memory-db";
import {HTTP_STATUSES} from "../../core/types/http-statuses";

export const testingVideosRouter = Router({})

testingVideosRouter.delete('/all-data', (_req, res) => {
    db.videos = []
    res.sendStatus(HTTP_STATUSES.NO_CONTENT_204)
})