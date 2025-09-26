import {Author} from "../models/author.model";
import {Book} from "../models/book.model";
import {CustomError} from "../middlewares/errorHandler";
import {BookCopy} from "../models/bookCopy.model";

export class BookService {
    // Récupère tous les livres
    public async getAllBooks(): Promise<Book[]> {
        return Book.findAll({
            include: [{
                model: Author,
                as: 'author'
            }]
        });
    }

    // Récupère un livre par ID
    public async getBookById(id: number): Promise<Book | null> {
        return Book.findByPk(id, {
            include: [{
                model: Author,
                as: 'author'
            }]
        });
    }

    // Récupère un livre par ID avec ses copies
    public async getBookkCopiesById(id: number): Promise<Book | null> {
        return Book.findByPk(id, {
            include: [{
                model: BookCopy,
                as: "copies"
            }]
        });
    }

    // Crée un nouveau livre
    public async createBook(title: string, publishYear: number, authorId: number, isbn: string): Promise<Book> {
        const author = await Author.findByPk(authorId);
        if (author) {
            return Book.create({
                title: title,
                publishYear: publishYear,
                authorId: authorId,
                isbn: isbn
            });
        } else {
            const error: CustomError = new Error(`Author with id ${authorId} not found`);
            error.status = 404;
            throw error;
        }
    }

    // Met à jour un livre par ID
    public async updateBook(id: number, title?: string, publishYear?: number, authorId?: number, isbn?: string): Promise<Book | null> {
        const book = await Book.findByPk(id);
        if (book) {
            if (title) book.title = title;
            if (publishYear !== undefined) book.publishYear = publishYear;
            if (authorId !== undefined) {
                const author = await Author.findByPk(authorId);
                if (author) book.authorId = authorId;
                else {
                    const error: CustomError = new Error(`Author with id ${authorId} not found`);
                    error.status = 404;
                    throw error;
                }
            }
            if (isbn) book.isbn = isbn;
            await book.save();
            return book;
        } else {
            const error: CustomError = new Error(`Book with id ${id} not found`);
            error.status = 404;
            throw error;
        }
    }

    // Supprime un livre par ID
    public async deleteBook(id: number): Promise<void> {
        const book = await Book.findByPk(id);
        if (book) {
            const bookCopy = await BookCopy.findAll({where: {bookId: id}});
            if (bookCopy && bookCopy.length > 0) {
                const error: CustomError = new Error('Cannot delete book with available copies');
                error.status = 400;
                throw error;
            } else {
                await book.destroy();
            }
        } else {
            const error: CustomError = new Error(`Book with id ${id} not found`);
            error.status = 404;
            throw error;
        }
    }
}

export const bookService = new BookService();
