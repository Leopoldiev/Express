import express from "express";
import request from "supertest";
import {setupApp} from "../../../src/setup-app";
import {HTTP_STATUSES} from "../../../src/core/types/http-statuses";
import {VideoInputDto} from "../../../src/videos/dto/video-input-dto";
import {db} from "../../../src/db/in-memory-db";

describe('Videos API', () => {
    const app = express();
    setupApp(app);

    const correctTestVideoData: VideoInputDto = {
        title: 'Pulp fiction',
        author: 'Quantine Tarantino',
        availableResolutions: ['P720']
    }

    beforeAll(async () => {
        await request(app).delete("/api/testing/all-data").expect(HTTP_STATUSES.NO_CONTENT_204);
    })

    it('Should return all videos from DB; GET /videos', async () => {
        await request(app).post('/api/videos').send(correctTestVideoData).expect(HTTP_STATUSES.CREATED_201);

        const videosResponse = await request(app).get(`/api/videos/`).expect(HTTP_STATUSES.OK_200)
        expect(videosResponse.body).toHaveLength(1)
    })

    it('Should return existing video from DB by id; GET /videos/{id}', async () => {
        const videoResponse = await request(app).post('/api/videos').send(correctTestVideoData).expect(HTTP_STATUSES.CREATED_201);
        const video = await request(app).get(`/api/videos/${videoResponse.body.id}`).expect(HTTP_STATUSES.OK_200);
        expect(video.body.id).toBe(videoResponse.body.id);

    })

    it('Should not return unexisting video from DB by id; GET /videos/{id}', async () => {
        const videoResponse = await request(app).post('/api/videos').send(correctTestVideoData).expect(HTTP_STATUSES.CREATED_201);
      await request(app).get(`/api/videos/${777}`).expect(HTTP_STATUSES.NOT_FOUND_404);
    })

    it('Should create correct video from DB by id; POST /api/videos', async () => {
        const videosResponse = await request(app).post('/api/videos').send(correctTestVideoData).expect(HTTP_STATUSES.CREATED_201);
        expect(videosResponse.body.id).toBe(1)
    })

    it('Should not create video with incorrect Dataset; POST /api/videos', async () => {
        const invalidDataSet = await request(app).post('/api/videos').send({
                ...correctTestVideoData,
                title: "Lorem Ipsumdasdasdfasfaffsddasdasdasdasdasdasdasdasdasdasdasdasdasdasdfsffgggfdsfeesfses",
                author: 'Quantine Tarantinodkfslkfjlksdfjklsdjflksdfjlksdfjkldsfjfdsks',
                availableResolutions: ['P4233']
            }
        ).expect(HTTP_STATUSES.BAD_REQUEST_400);
        expect(invalidDataSet.body.errorMessages.length).toBe(3);
    })
    it('Should update correct video from DB by id; PUT /api/videos/{id}', async () => {
        await request(app).post('/api/videos').send(correctTestVideoData).expect(HTTP_STATUSES.CREATED_201);
        const videoResponse = await request(app).post('/api/videos').send(correctTestVideoData).expect(HTTP_STATUSES.CREATED_201);

        await request(app).put(`/api/videos/${videoResponse.body.id}`).send({
            title: "Dusk till down",
            author: "Quantine Tarantino",
            availableResolutions: ['P720'],
            canBeDownloaded: true,
            minAgeRestriction: 18,
            publicationDate: new Date().toISOString(),
        })

        expect(db.videos[1].title).toBe("Dusk till down")
    })
    it('Should not update video with unexisting id; PUT /api/videos/{id}', async () => {
        await request(app).post('/api/videos').send(correctTestVideoData).expect(HTTP_STATUSES.CREATED_201);
        await request(app).put(`/api/videos/${777}`).send({
            title: "Dusk till down",
            author: "Quantine Tarantino",
            availableResolutions: ['P720'],
            canBeDownloaded: true,
            minAgeRestriction: 18,
            publicationDate: new Date().toISOString(),
        }).expect(HTTP_STATUSES.NOT_FOUND_404);
    })
    it('Should not update video with incorrect dataset; PUT /api/videos/{id}', async () => {
        await request(app).post('/api/videos').send(correctTestVideoData).expect(HTTP_STATUSES.CREATED_201);
        const videoResponse = await request(app).post('/api/videos').send(correctTestVideoData).expect(HTTP_STATUSES.CREATED_201);

        const invalidDataSet = await request(app).put(`/api/videos/${videoResponse.body.id}`).send({
            title: "Dusk till downgdgdfgdgdfgdgdfgdfgdfgdgdfgdgdgdfgdgdgdgdgdgdgdgdgdggddfgdfgdfgdfgfdgfdg",
            author: "Quantine Tarantinogfdgdgfdgfdgdfgfdgfdgfdgdgdfgdfgdfgdggdgdfgdfgfdgfdgfdgfdgdgdfgdfgdfddgdg",
            availableResolutions: ['P72'],
            canBeDownloaded: 212,
            minAgeRestriction: 186,
            publicationDate: "16-11-2006",
        }).expect(HTTP_STATUSES.BAD_REQUEST_400);

        expect(invalidDataSet.body.errorMessages.length).toBe(6);
    })

    it('Should delete video from DB by id; DELETE /api/videos/{id}', async () => {
        const videoResponse = await request(app).post('/api/videos').send(correctTestVideoData).expect(HTTP_STATUSES.CREATED_201);
        await request(app).delete(`/api/videos/${videoResponse.body.id}`).expect(HTTP_STATUSES.NO_CONTENT_204);
        expect(db.videos.length).toBe(0);
    })

    it('Should not delete unexisting video from DB by id; DELETE /api/videos/{id}', async () => {
        await request(app).post('/api/videos').send(correctTestVideoData).expect(HTTP_STATUSES.CREATED_201);
        await request(app).delete(`/api/videos/${777}`).expect(HTTP_STATUSES.NOT_FOUND_404);
    })
})