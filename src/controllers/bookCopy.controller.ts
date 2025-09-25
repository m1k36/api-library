import {Controller, Get, Path, Route, Tags} from "tsoa";
import {BookCopyDTO} from "../dto/bookCopy.dto";
import {bookCopyService} from "../services/bookCopy.service";
import {CustomError} from "../middlewares/errorHandler";

@Route("bookCopies")
@Tags("BookCopies")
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
}
