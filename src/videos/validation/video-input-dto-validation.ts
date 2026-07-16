import {VideoInputDto} from "../dto/video-input-dto";
import {FieldError} from "../../core/types/field-error";
import {isInvalidString} from "../../core/utils/isInvalidString-utils";
import {hasInvalidResolutions} from "../../core/utils/hasInvalidResolutions-utils";

export const validateVideoInputDto = (videoInput: VideoInputDto) => {
    const errors: FieldError[] = []

    if (isInvalidString(videoInput.title, 1, 40)) {
        errors.push({field: 'title', message: 'Invalid title.'})
    }

    if (isInvalidString(videoInput.author, 1, 20)) {
        errors.push({field: 'author', message: 'Invalid author.'})
    }

    if (!Array.isArray(videoInput.availableResolutions)) {
        errors.push({field: 'availableResolutions', message: 'availableResolutions must be an array.'})
    } else {
        if (hasInvalidResolutions(videoInput.availableResolutions)) {
            errors.push({field: 'availableResolutions', message: 'Invalid resolutions.'})
        }
    }

    return errors
}