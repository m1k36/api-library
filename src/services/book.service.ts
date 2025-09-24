import {Author} from "../models/author.model";
import {Book} from "../models/book.model";
import {CustomError} from "../middlewares/errorHandler";

export class BookService {
    public async getAllBooks(): Promise<Book[]> {
        return Book.findAll({
            include: [{
                model: Author,
                as: 'author'
            }]
        });
    }

    public async getBookById(id: number): Promise<Book | null> {
        return Book.findByPk(id, {
            include: [{
                model: Author,
                as: 'author'
            }]
        })
    }

    public async createBook(title: string, publishYear: number, authorId: number, isbn: string): Promise<Book> {
        const author = await Author.findByPk(authorId)
        if (author) {
            return Book.create({
                title: title,
                publishYear: publishYear,
                authorId: authorId,
                isbn: isbn
            })
        } else {
            let error: CustomError = new Error(`Author with id ${authorId} not found`);
            error.status = 404;
            throw error;
        }
    }

    public async updateBook(id: number, title?: string, publishYear?: number, authorId?: number, isbn?: string): Promise<Book | null> {
        const book = await Book.findByPk(id)
        const author = await Author.findByPk(authorId)
        if (book && author) {
            if (title) book.title = title
            if (publishYear) book.publishYear = publishYear
            if (authorId) book.authorId = authorId
            if (isbn) book.isbn = isbn
            await book.save()
            return book
        }
        return null
    }
}

export const bookService = new BookService();
