import { Op } from 'sequelize';
import { Book, User } from '../models/index.js';

// GET /api/books?genre=poesia&format=digital&search=caballo (Público - usa req.query)
export const getAllBooks = async (req, res, next) => {
  try {
    const { genre, format, search } = req.query;
    const where = {};

    if (genre) {
      where.genre = { [Op.like]: `%${genre}%` };
    }
    if (format) {
      where.format = format;
    }
    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { authorName: { [Op.like]: `%${search}%` } },
      ];
    }

    const books = await Book.findAll({
      where,
      include: [{ model: User, as: 'publisherUser', attributes: ['id', 'username', 'role'] }],
    });

    res.status(200).json({
      ok: true,
      total: books.length,
      books,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/books/:id (Público - usa req.params)
export const getBookById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const book = await Book.findByPk(id, {
      include: [{ model: User, as: 'publisherUser', attributes: ['id', 'username', 'role'] }],
    });

    if (!book) {
      const error = new Error('Libro no encontrado.');
      error.status = 404;
      throw error;
    }

    res.status(200).json({ ok: true, book });
  } catch (error) {
    next(error);
  }
};

// POST /api/books (Solo autor, editorial o admin)
export const createBook = async (req, res, next) => {
  try {
    const { title, authorName, publisher, genre, synopsis, previewText, format, price, stockPrint } = req.body;

    if (!title || !authorName || !genre || !synopsis || price === undefined) {
      const error = new Error('Faltan campos obligatorios: title, authorName, genre, synopsis, price.');
      error.status = 400;
      throw error;
    }

    const newBook = await Book.create({
      title,
      authorName,
      publisher: publisher || 'Independiente',
      genre,
      synopsis,
      previewText,
      format: format || 'digital',
      price,
      stockPrint: stockPrint || 0,
      userId: req.user.id, // Toma el ID del usuario autenticado desde la cookie JWT
    });

    res.status(201).json({
      ok: true,
      message: 'Libro publicado exitosamente en SeedLibra',
      book: newBook,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/books/:id (Solo dueño del libro o admin - usa req.params)
export const updateBook = async (req, res, next) => {
  try {
    const { id } = req.params;
    const book = await Book.findByPk(id);

    if (!book) {
      const error = new Error('Libro no encontrado.');
      error.status = 404;
      throw error;
    }

    if (book.userId !== req.user.id && req.user.role !== 'admin') {
      const error = new Error('No tienes permiso para editar un libro que no publicaste.');
      error.status = 403;
      throw error;
    }

    await book.update(req.body);

    res.status(200).json({
      ok: true,
      message: 'Libro actualizado correctamente',
      book,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/books/:id (Solo dueño del libro o admin - usa req.params)
export const deleteBook = async (req, res, next) => {
  try {
    const { id } = req.params;
    const book = await Book.findByPk(id);

    if (!book) {
      const error = new Error('Libro no encontrado.');
      error.status = 404;
      throw error;
    }

    if (book.userId !== req.user.id && req.user.role !== 'admin') {
      const error = new Error('No tienes permiso para eliminar este libro.');
      error.status = 403;
      throw error;
    }

    await book.destroy();

    res.status(200).json({
      ok: true,
      message: 'Libro eliminado del catálogo.',
    });
  } catch (error) {
    next(error);
  }
};