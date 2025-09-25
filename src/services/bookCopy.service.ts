import {BookCopy} from "../models/bookCopy.model";
import {Book} from "../models/book.model";
import {CustomError} from "../middlewares/errorHandler";

export class BookCopyService {
    public async getAllBookCopies(): Promise<BookCopy[]> {
        return BookCopy.findAll({
            include: [{
                model: Book,
                as: 'book'
            }]
        })
    }

    public async getBookCopyById(id: number): Promise<BookCopy | null> {
        return BookCopy.findByPk(id, {
            include: [{
                model: Book,
                as: 'book'
            }]
        })
    }

    public async createBookCopy(bookId: number, available: boolean, state: number): Promise<BookCopy> {
        const book = await Book.findByPk(bookId);
        if (book) {
            return BookCopy.create({
                bookId: bookId,
                available: available,
                state: state
            })
        } else {
            let error: CustomError = new Error(`Book with id ${bookId} not found`);
            error.status = 404;
            throw error;
        }
    }

    public async updateBookCopy(id: number, bookId?: number, available?: boolean, state?: number): Promise<BookCopy | null> {
        const bookCopy = await BookCopy.findByPk(id)
        if (bookCopy) {
            if (bookId  !== undefined) {
                const book = await Book.findByPk(bookId)
                if (book) bookCopy.bookId = bookId
                else {
                    let error: CustomError = new Error(`Book with id ${bookId} not found`);
                    error.status = 404;
                    throw error;
                }
            }
            if (available !== undefined) bookCopy.available = available
            if (state !== undefined) bookCopy.state = state
            await bookCopy.save()
            return bookCopy
        } else {
            let error: CustomError = new Error(`BookCopy with id ${id} not found`);
            error.status = 404;
            throw error;
        }
    }

    public async deleteBookCopy(id: number): Promise<void> {
        const bookCopy = await BookCopy.findByPk(id);
        if (bookCopy) {
            await bookCopy.destroy()
        } else {
            let error: CustomError = new Error(`BookCopy with id ${id} not found`);
            error.status = 404;
            throw error;
        }
    }
}

export const bookCopyService = new BookCopyService();