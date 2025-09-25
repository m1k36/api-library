import {Body, Controller, Delete, Get, Patch, Path, Post, Route, Security, Tags} from "tsoa";
import {BookDTO} from "../dto/book.dto";
import {bookService} from "../services/book.service";
import {CustomError} from "../middlewares/errorHandler";
import {BookCopyDTO} from "../dto/bookCopy.dto";

@Route("books")
@Tags("Books")
export class BookController extends Controller {
    // Récupère tous les livres
    @Get("/")
    @Security("jwt", ["admin", "user", "manager"])
    public async getAllBooks(): Promise<BookDTO[]> {
        return bookService.getAllBooks();
    }

    // Récupère un livre par ID
    @Get("{id}")
    @Security("jwt", ["admin", "user", "manager"])
    public async getBookById(@Path() id: number): Promise<BookDTO | null> {
        const book = await bookService.getBookById(id);
        if (!book) {
            let error: CustomError = new Error(`Book with id ${id} not found`);
            error.status = 404;
            throw error;
        } else {
            return book;
        }
    }

    // Récupère un livre par ID avec ses copies
    @Get("{id}/book-copies")
    @Security("jwt", ["admin", "user", "manager"])
    public async getBookCopiesById(@Path() id: number): Promise<BookDTO> {
        const bookAndCopies = await bookService.getBookkCopiesById(id)
        if (!bookAndCopies) {
            let error: CustomError = new Error(`Book with id ${id} not found`);
            error.status = 404;
            throw error;
        } else {
            return bookAndCopies
        }
    }

    // Crée un nouveau livre
    @Post("/")
    @Security("jwt", ["admin", "user", "manager"])
    public async createBook(@Body() requestBody: BookDTO): Promise<BookDTO> {
        const {title, publishYear, author, isbn} = requestBody
        if (!author || author.id === undefined) {
            let error: CustomError = new Error(`Author id is required to create a book`);
            error.status = 400;
            throw error;
        } else {
            return bookService.createBook(title, publishYear, author.id, isbn)
        }
    }

    // Met à jour un livre par ID
    @Patch("{id}")
    @Security("jwt", ["admin", "manager"])
    public async updateBook(
        @Path() id: number,
        @Body() requestBody: BookDTO
    ): Promise<BookDTO | null> {
        const {title, publishYear, author, isbn} = requestBody
        return bookService.updateBook(id, title, publishYear, author?.id, isbn)
    }

    // Supprime un livre par ID
    @Delete("{id}")
    @Security("jwt", ["admin"])
    public async deleteBook(@Path() id: number): Promise<void> {
        return bookService.deleteBook(id)
    }
}