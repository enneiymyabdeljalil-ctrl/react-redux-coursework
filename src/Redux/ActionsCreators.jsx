



import { MODIFIER_BUDG, AJOUTER_BUDG, AJOUTER_EXPE, SUPM_EXPE } from './ActionsTypes';

export const action = (payload) => {
    return {
        type: MODIFIER_BUDG,
        payload,
    };
};

export const actionAjouterBudge = (payload) => {
    return {
        type: AJOUTER_BUDG,
        payload,
    };
};

export const actionAjouter = (payload) => {
    return {
        type: AJOUTER_EXPE,
        payload,
    };
};

export const actionSup = (payload) => {
    return {
        type: SUPM_EXPE,
        payload,
    };
};