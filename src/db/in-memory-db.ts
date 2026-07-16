import {Video} from "../videos/types/video";

export const db = {
    videos: <Video[]>[
        {
            id: 1,
            title: 'Star Wars',
            author: 'George Lucas',
            canBeDownloaded: true,
            minAgeRestriction: 10,
            createdAt: new Date().toISOString(),
            publicationDate: (new Date().toISOString()),
            availableResolutions: ["P1080", "P1440", "P2160"]
        },
        {
            id: 2,
            title: 'Gentelmans',
            author: 'Guy Ritchie',
            canBeDownloaded: true,
            minAgeRestriction: 18,
            createdAt: new Date().toISOString(),
            publicationDate: (new Date().toISOString()),
            availableResolutions: ["P1080", "P1440", "P2160"]
        },
    ]
}