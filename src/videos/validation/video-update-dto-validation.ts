import {FieldError} from "../../core/types/field-error";
import {isInvalidString} from "../../core/utils/isInvalidString-utils";
import {hasInvalidResolutions} from "../../core/utils/hasInvalidResolutions-utils";
import {VideoUpdateDto} from "../dto/video-update-dto";

export const validateVideoUpdateDto = (videoUpdate: VideoUpdateDto) => {
    const errors: FieldError[] = []

    const ISO_DATE_REGEX =
        /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;

    if (isInvalidString(videoUpdate.title, 1, 40)) {
        errors.push({field: 'title', message: 'Invalid title.'})
    }

    if (isInvalidString(videoUpdate.author, 1, 20)) {
        errors.push({field: 'author', message: 'Invalid author.'})
    }

    if (!Array.isArray(videoUpdate.availableResolutions)) {
        errors.push({field: 'availableResolutions', message: 'availableResolutions must be an array.'})
    } else {
        if (hasInvalidResolutions(videoUpdate.availableResolutions)) {
            errors.push({field: 'availableResolutions', message: 'Invalid resolutions.'})
        }
    }

    if (typeof (videoUpdate.canBeDownloaded) !== 'boolean') {
        errors.push({field: 'canBeDownloaded', message: 'canBeDownloaded must be boolean.'})
    }

    if (videoUpdate.minAgeRestriction !== null &&
        (
            typeof videoUpdate.minAgeRestriction !== 'number' ||
            videoUpdate.minAgeRestriction < 1 ||
            videoUpdate.minAgeRestriction > 18
        )) {
        errors.push({field: 'minAgeRestriction', message: 'minAgeRestriction must be between 1 and 18 or null.'})
    }

    if (!ISO_DATE_REGEX.test(videoUpdate.publicationDate)) {
        errors.push({field: 'publicationDate', message: 'Invalid date.'})
    }

    return errors
}