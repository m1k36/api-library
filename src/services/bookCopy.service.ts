import {BookCopy} from "../models/bookCopy.model";
import {Book} from "../models/book.model";
import {CustomError} from "../middlewares/errorHandler";

export class BookCopyService {
    // Récupère toutes les copies de livres
    public async getAllBookCopies(): Promise<BookCopy[]> {
        return BookCopy.findAll({
            include: [{
                model: Book,
                as: 'book'
            }]
        });
    }

    // Récupère une copie de livre par ID
    public async getBookCopyById(id: number): Promise<BookCopy | null> {
        return BookCopy.findByPk(id, {
            include: [{
                model: Book,
                as: 'book'
            }]
        });
    }

    // Crée une copie de livre
    public async createBookCopy(bookId: number, available: boolean, state: number): Promise<BookCopy> {
        const book = await Book.findByPk(bookId);
        if (book) {
            return BookCopy.create({
                bookId: bookId,
                available: available,
                state: state
            });
        } else {
            const error: CustomError = new Error(`Book with id ${bookId} not found`);
            error.status = 404;
            throw error;
        }
    }

    // Met à jour une copie de livre par ID
    public async updateBookCopy(id: number, bookId?: number, available?: boolean, state?: number): Promise<BookCopy | null> {
        const bookCopy = await BookCopy.findByPk(id);
        if (bookCopy) {
            if (bookId !== undefined) {
                const book = await Book.findByPk(bookId);
                if (book) bookCopy.bookId = bookId;
                else {
                    const error: CustomError = new Error(`Book with id ${bookId} not found`);
                    error.status = 404;
                    throw error;
                }
            }
            if (available !== undefined) bookCopy.available = available;
            if (state !== undefined) bookCopy.state = state;
            await bookCopy.save();
            return bookCopy;
        } else {
            const error: CustomError = new Error(`BookCopy with id ${id} not found`);
            error.status = 404;
            throw error;
        }
    }

    // Supprime une copie par ID
    public async deleteBookCopy(id: number): Promise<void> {
        const bookCopy = await BookCopy.findByPk(id);
        if (bookCopy) {
            await bookCopy.destroy();
        } else {
            const error: CustomError = new Error(`BookCopy with id ${id} not found`);
            error.status = 404;
            throw error;
        }
    }
}

export const bookCopyService = new BookCopyService();