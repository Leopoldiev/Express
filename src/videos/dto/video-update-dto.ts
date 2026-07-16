import {VideoQuality} from "../types/video";

export type VideoUpdateDto = {
    title: string
    author: string
    availableResolutions: VideoQuality[]
    canBeDownloaded: boolean
    minAgeRestriction: number
    publicationDate: string
}