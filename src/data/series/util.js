// Lien vers un document du Drive du groupe.
export const drive = (id, format = 'PDF') => ({ url: `https://drive.google.com/file/d/${id}/view`, format });
