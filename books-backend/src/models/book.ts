export class Book {
    title: string;
    author: string;
    genre: string;
    publishedYear: number;

    constructor(title: string, author: string, genre: string, publishedYear: number) {
        this.title = title;
        this.author = author;
        this.genre = genre;
        this.publishedYear = publishedYear;
    }
}