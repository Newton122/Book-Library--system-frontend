class BookRepository {
    private books: any[] = [];

    saveBook(book: any) {
        this.books.push(book);
        return book;
    }

    findAllBooks() {
        return this.books;
    }
}

export default BookRepository;