import type { Request, Response } from 'express';

import { createAuthor, getAllAuthors } from '@/services';
import { handleError, sendSuccess } from '@/utils';

    export async function getAllAuthorsController(req: Request, res: Response) {
  try {
    const author = await getAllAuthors();
    return res.status(200).json({
      error: false,
      data: author,
    });
  } catch (error) {
    return res.status(500).json({ error: true, errorCode: 'ERR_SEARCH_AUTORES', message: 'Erro ao buscar autores'});
  }
}

    export async function createAuthorsController(req: Request, res: Response) {
  try {
    const author = await createAuthor();
    return sendSuccess(res, `Autor criado com sucesso com ID ${author.id}`, 201);
  } catch (error: any) {
    return handleError(res, error);
  }
}