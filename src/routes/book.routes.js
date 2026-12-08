import { Router } from 'express';
import {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} from '../controllers/book.controller.js';
import { verifyToken, authorizeRoles } from '../middlewares/auth.middleware.js';

const router = Router();

/**
 * @swagger
 * /api/books:
 *   get:
 *     summary: Obtener el catálogo de libros con filtros opcionales (req.query)
 *     tags: [Books]
 *     parameters:
 *       - in: query
 *         name: genre
 *         schema:
 *           type: string
 *         description: Filtrar por género literario (ej. Poesía)
 *       - in: query
 *         name: format
 *         schema:
 *           type: string
 *           enum: [digital, fisico, ambos]
 *         description: Filtrar por formato
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Buscar por título o nombre de autor
 *     responses:
 *       200:
 *         description: Lista de libros obtenida correctamente
 */
router.get('/', getAllBooks);

/**
 * @swagger
 * /api/books/{id}:
 *   get:
 *     summary: Obtener el detalle de un libro por su ID (req.params)
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Detalle del libro
 *       404:
 *         description: Libro no encontrado
 */
router.get('/:id', getBookById);

/**
 * @swagger
 * /api/books:
 *   post:
 *     summary: Publicar un nuevo libro (Requiere rol autor, editorial o admin)
 *     tags: [Books]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Book'
 *     responses:
 *       201:
 *         description: Libro creado exitosamente
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos suficientes
 */
router.post('/', verifyToken, authorizeRoles('autor', 'editorial', 'admin'), createBook);

/**
 * @swagger
 * /api/books/{id}:
 *   put:
 *     summary: Actualizar un libro existente
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Book'
 *     responses:
 *       200:
 *         description: Libro actualizado
 */
router.put('/:id', verifyToken, authorizeRoles('autor', 'editorial', 'admin'), updateBook);

/**
 * @swagger
 * /api/books/{id}:
 *   delete:
 *     summary: Eliminar un libro del catálogo
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Libro eliminado
 */
router.delete('/:id', verifyToken, authorizeRoles('autor', 'editorial', 'admin'), deleteBook);

export default router;