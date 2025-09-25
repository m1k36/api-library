import {BookCopy} from "../models/bookCopy.model";
import {Book} from "../models/book.model";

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
}

export const bookCopyService = new BookCopyService();