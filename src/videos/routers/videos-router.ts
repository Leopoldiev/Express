import {Router, Request, Response} from "express";
import {HTTP_STATUSES} from "../../core/types/http-statuses";
import {db} from "../../db/in-memory-db";
import {Video} from "../types/video";
import {VideoInputDto} from "../dto/video-input-dto";
import {validateVideoInputDto} from "../validation/video-input-dto-validation";
import {CreateErrorMessage} from "../../core/utils/error-utils";
import {FieldError} from "../../core/types/field-error";
import {VideoUpdateDto} from "../dto/video-update-dto";
import {validateVideoUpdateDto} from "../validation/video-update-dto-validation";


export const videosRouter = Router({})

videosRouter.get('/', (req: Request, res: Response<Video[]>) => {
    res.status(HTTP_STATUSES.OK_200).send(db.videos)
})

videosRouter.get('/:id', (req: Request<{ id: string }>, res: Response<Video>) => {
    if (req.params.id) {
        const video = db.videos.find((video) => video.id === Number(req.params.id))
        if (video) {
            res.status(HTTP_STATUSES.OK_200).send(video)
            return
        }
    }
    res.sendStatus(HTTP_STATUSES.NOT_FOUND_404)
})

videosRouter.post('/', (req: Request<{}, {}, VideoInputDto>, res: Response<Video | {
    errorsMessages: FieldError[]
}>) => {
    const errors = validateVideoInputDto(req.body)
    if (errors.length > 0) {
        res.status(HTTP_STATUSES.BAD_REQUEST_400).send(CreateErrorMessage(errors))
        return
    }

    const lastVideo = db.videos[db.videos.length - 1];

    const createdDate = new Date();
    const publicationDate = new Date(createdDate);
    publicationDate.setDate(publicationDate.getDate() + 1);

    const newVideo: Video = {
        id: lastVideo ? lastVideo.id + 1 : 1,
        title: req.body.title,
        author: req.body.author,
        canBeDownloaded: false,
        minAgeRestriction: null,
        createdAt: createdDate.toISOString(),
        publicationDate: publicationDate.toISOString(),
        availableResolutions: req.body.availableResolutions
    }

    db.videos.push(newVideo)
    res.status(HTTP_STATUSES.CREATED_201).send(newVideo)
})

videosRouter.put('/:id', (req: Request<{ id: string }, {}, VideoUpdateDto>, res: Response) => {
    const errors = validateVideoUpdateDto(req.body)
    if (errors.length > 0) {
        res.status(HTTP_STATUSES.BAD_REQUEST_400).send(CreateErrorMessage(errors))
        return
    }
    if (req.params.id) {
        const videoIndex = db.videos.findIndex((video) => video.id === Number(req.params.id))
        if (videoIndex !== -1) {

            const createdDateDate = new Date(req.body.publicationDate);
            createdDateDate.setDate(createdDateDate.getDate() - 1);

            const updatedVideo: Video = {
                id: Number(req.params.id),
                title: req.body.title,
                author: req.body.author,
                canBeDownloaded: req.body.canBeDownloaded || false,
                minAgeRestriction: req.body.minAgeRestriction || null,
                createdAt: createdDateDate.toISOString(),
                publicationDate: req.body.publicationDate,
                availableResolutions: req.body.availableResolutions
            }
            db.videos.splice(videoIndex, 1, updatedVideo)
            res.sendStatus(HTTP_STATUSES.NO_CONTENT_204)
            return;
        }
    }
    res.sendStatus(HTTP_STATUSES.NOT_FOUND_404)
})

videosRouter.delete('/:id', (req: Request<{ id: string }>, res: Response) => {
    if (req.params.id) {
        const videoIndex = db.videos.findIndex((video) => video.id === Number(req.params.id))
        if (videoIndex !== -1) {
            db.videos.splice(videoIndex, 1)
            res.sendStatus(HTTP_STATUSES.NO_CONTENT_204)
            return
        }
    }
    res.sendStatus(HTTP_STATUSES.NOT_FOUND_404)
})