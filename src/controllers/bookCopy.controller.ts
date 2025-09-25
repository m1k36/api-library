import {Controller, Get, Route, Tags} from "tsoa";
import {BookCopyDTO} from "../dto/bookCopy.dto";
import {bookCopyService} from "../services/bookCopy.service";

@Route("bookCopies")
@Tags("BookCopies")
export class BookCopyController extends Controller {
    @Get("/")
    public async getBookCopies(): Promise<BookCopyDTO[]> {
        return bookCopyService.getAllBookCopies();
    }
}
