import express,{Express} from "express";
import {videosRouter} from "./videos/routers/videos-router";
import {testingVideosRouter} from "./videos/routers/testing-videos-router";

export const setupApp = (app:Express) => {
    app.use(express.json())

    app.use('/testing',testingVideosRouter)
    app.use('/videos',videosRouter)

    return app
}