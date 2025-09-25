import {Body, Controller, Delete, Get, Patch, Path, Post, Route, Tags} from "tsoa";
import {BookCopyDTO} from "../dto/bookCopy.dto";
import {bookCopyService} from "../services/bookCopy.service";
import {CustomError} from "../middlewares/errorHandler";

@Route("book-copies")
@Tags("Book-copies")
export class BookCopyController extends Controller {
    @Get("/")
    public async getBookCopies(): Promise<BookCopyDTO[]> {
        return bookCopyService.getAllBookCopies();
    }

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

    @Patch("{id}")
    public async updateBookCopy(
        @Path() id: number,
        @Body() requestBody: BookCopyDTO
    ): Promise<BookCopyDTO | null> {
        const {book, available, state} = requestBody
        return bookCopyService.updateBookCopy(id, book?.id, available, state)
    }

    @Delete("{id}")
    public async deleteBookCopy(@Path() id: number): Promise<void> {
        return bookCopyService.deleteBookCopy(id)
    }
}
