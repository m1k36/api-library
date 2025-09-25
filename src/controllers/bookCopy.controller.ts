import {Body, Controller, Delete, Get, Patch, Path, Post, Route, Security, Tags} from "tsoa";
import {BookCopyDTO} from "../dto/bookCopy.dto";
import {bookCopyService} from "../services/bookCopy.service";
import {CustomError} from "../middlewares/errorHandler";

@Route("book-copies")
@Tags("Book-copies")
@Security("jwt")
export class BookCopyController extends Controller {
    // Récupère toutes les copies de livres
    @Get("/")
    public async getBookCopies(): Promise<BookCopyDTO[]> {
        return bookCopyService.getAllBookCopies();
    }

    // Récupère une copie de livre par ID
    @Get("{id}")
    public async getBookCopy(@Path() id: number): Promise<BookCopyDTO | null> {
        const bookCopy = await bookCopyService.getBookCopyById(id);
        if (!bookCopy) {
            let error: CustomError = new Error(`BookCopy with id ${id} not found`);
            error.status = 404;
            throw error;
        } else {
            return bookCopy;
        }
    }

    // Crée une copie de livre
    @Post("/")
    public async createBookCopy(@Body() requestBody: BookCopyDTO): Promise<BookCopyDTO> {
        const {book, available, state} = requestBody
        if (!book || book.id == undefined) {
            let error: CustomError = new Error(`Book id is required to create a book copy`);
            error.status = 404;
            throw error;
        } else {
            return bookCopyService.createBookCopy(book.id, available, state);
        }
    }

    // Met à jour une copie de livre par ID
    @Patch("{id}")
    public async updateBookCopy(
        @Path() id: number,
        @Body() requestBody: BookCopyDTO
    ): Promise<BookCopyDTO | null> {
        const {book, available, state} = requestBody
        return bookCopyService.updateBookCopy(id, book?.id, available, state)
    }

    // Supprime une copie par ID
    @Delete("{id}")
    public async deleteBookCopy(@Path() id: number): Promise<void> {
        return bookCopyService.deleteBookCopy(id)
    }
}
