import {VIDEO_QUALITIES, VideoQuality} from "../../videos/types/video";

export const hasInvalidResolutions = (resolutions:VideoQuality[]) => {
    const validResolutions=Object.values(VIDEO_QUALITIES)
    return resolutions.some((video) => !validResolutions.includes(video))
}