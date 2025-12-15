import {Puppy} from "../types";

export async function getPuppies() {
    try {
        const response = await fetch("http://react-from-scratch-api.test/api/puppies");
        const {data} = await response.json();
        if (!response.ok) {
            throw data;
        }
        return data;
    }catch (error) {
        console.log(error);
        throw error;
    }
}

export async function toggleLikedStatus(id: Puppy['id']) {
    try {
        const response = await fetch(`http://react-from-scratch-api.test/api/puppies/${id}/like`, {
            method: 'PATCH',
            headers: {
                'accept': 'application/json',
            }
        });
        if (!response.ok) {
            throw await response.json();
        }
        const {data} = await response.json();
        return data;
    }catch (error) {
        throw error;
    }
}

export async function createNewPuppy(formData: FormData) {
    try {
        const response = await fetch(`http://react-from-scratch-api.test/api/puppies`, {
            method: 'POST',
            headers: {
                Accept: 'application/json',
            },
            body: formData,
        });
        if (!response.ok) {
            throw await response.json();
        }
        const data = await response.json();
        return data;
    }catch (error) {
        return error;
    }
}