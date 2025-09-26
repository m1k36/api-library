import {Body, Controller, Delete, Get, Patch, Path, Post, Route, Security, Tags} from "tsoa";
import {BookCopyDTO} from "../dto/bookCopy.dto";
import {bookCopyService} from "../services/bookCopy.service";
import {CustomError} from "../middlewares/errorHandler";

@Route("book-copies")
@Tags("Book-copies")
export class BookCopyController extends Controller {
    // Récupère toutes les copies de livres
    @Get("/")
    @Security("jwt", ["read/bookCopy"])
    public async getBookCopies(): Promise<BookCopyDTO[]> {
        return bookCopyService.getAllBookCopies();
    }

    // Récupère une copie de livre par ID
    @Get("{id}")
    @Security("jwt", ["read/bookCopy"])
    public async getBookCopy(@Path() id: number): Promise<BookCopyDTO | null> {
        const bookCopy = await bookCopyService.getBookCopyById(id);
        if (!bookCopy) {
            const error: CustomError = new Error(`BookCopy with id ${id} not found`);
            error.status = 404;
            throw error;
        } else {
            return bookCopy;
        }
    }

    // Crée une copie de livre
    @Post("/")
    @Security("jwt", ["create/bookCopy"])
    public async createBookCopy(@Body() requestBody: BookCopyDTO): Promise<BookCopyDTO> {
        const {book, available, state} = requestBody;
        if (!book || book.id == undefined) {
            const error: CustomError = new Error("Book id is required to create a book copy");
            error.status = 404;
            throw error;
        } else {
            return bookCopyService.createBookCopy(book.id, available, state);
        }
    }

    // Met à jour une copie de livre par ID
    @Patch("{id}")
    @Security("jwt", ["update/bookCopy"])
    public async updateBookCopy(
        @Path() id: number,
        @Body() requestBody: BookCopyDTO
    ): Promise<BookCopyDTO | null> {
        const {book, available, state} = requestBody;
        return bookCopyService.updateBookCopy(id, book?.id, available, state);
    }

    // Supprime une copie par ID
    @Delete("{id}")
    @Security("jwt", ["delete/bookCopy"])
    public async deleteBookCopy(@Path() id: number): Promise<void> {
        return bookCopyService.deleteBookCopy(id);
    }
}
