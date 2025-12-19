class BooksController {
    constructor(private booksService: BooksService) {}

    async createBook(req: Request, res: Response) {
        try {
            const bookData = req.body;
            const newBook = await this.booksService.addBook(bookData);
            res.status(201).json(newBook);
        } catch (error) {
            res.status(500).json({ message: 'Error creating book', error });
        }
    }

    async getBooks(req: Request, res: Response) {
        try {
            const books = await this.booksService.fetchBooks();
            res.status(200).json(books);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching books', error });
        }
    }

    async getBookById(req: Request, res: Response) {
        try {
            const bookId = req.params.id;
            const book = await this.booksService.fetchBookById(bookId);
            if (book) {
                res.status(200).json(book);
            } else {
                res.status(404).json({ message: 'Book not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error fetching book', error });
        }
    }
}

export default BooksController;