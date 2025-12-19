export class BooksService {
    private bookRepository: any; // Replace 'any' with the actual type of your repository

    constructor(bookRepository: any) {
        this.bookRepository = bookRepository;
    }

    async addBook(bookData: any): Promise<any> { // Replace 'any' with the actual type for bookData
        return await this.bookRepository.saveBook(bookData);
    }

    async fetchBooks(): Promise<any[]> { // Replace 'any' with the actual type for the returned books
        return await this.bookRepository.findAllBooks();
    }
}