import { Router } from 'express';
import BooksController from '../controllers/booksController';

const router = Router();
const booksController = new BooksController();

router.post('/books', booksController.createBook.bind(booksController));
router.get('/books', booksController.getBooks.bind(booksController));
router.get('/books/:id', booksController.getBookById.bind(booksController));

export default function setRoutes(app) {
    app.use('/api', router);
}