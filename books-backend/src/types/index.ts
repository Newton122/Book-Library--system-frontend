export interface Book {
    id: string;
    title: string;
    author: string;
    genre: string;
    publishedDate: Date;
}

export interface CreateBookDTO {
    title: string;
    author: string;
    genre: string;
    publishedDate: Date;
}