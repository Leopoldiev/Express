import {FieldError} from "../types/field-error";

export const CreateErrorMessage = (errors: FieldError[]):{errorMessages:FieldError[]}  => {
    return {errorMessages:errors}

}