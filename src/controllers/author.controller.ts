import {Controller, Get, Post, Delete, Route, Path, Body, Tags, Patch, Security} from "tsoa";
import {authorService} from "../services/author.service";
import {AuthorDTO} from "../dto/author.dto";
import {Author} from "../models/author.model";
import {CustomError} from "../middlewares/errorHandler";

@Route("authors")
@Tags("Authors")
export class AuthorController extends Controller {
    // Récupère tous les auteurs
    @Get("/")
    @Security("jwt", ["read/author"])
    public async getAllAuthors(): Promise<AuthorDTO[]> {
        return authorService.getAllAuthors();
    }

    // Récupère un auteur par ID
    @Get("{id}")
    @Security("jwt", ["read/author"])
    public async getAuthorById(@Path() id: number): Promise<AuthorDTO | null> {
        const author: Author | null = await authorService.getAuthorById(id);
        if (!author) {
            const error: CustomError = new Error(`Author with id ${id} not found`);
            error.status = 404;
            throw error;
        } else {
            return author;
        }
    }

    // Récupère un auteur par ID avec ses livres
    @Get("{id}/books")
    @Security("jwt", ["read/author"])
    public async getAuthorBooksById(@Path() id: number): Promise<AuthorDTO> {
        const authorBooks = await authorService.getAuthorBooksById(id);
        if (!authorBooks) {
            const error: CustomError = new Error(`Author with id ${id} not found`);
            error.status = 404;
            throw error;
        } else {
            return authorBooks;
        }
    }

    // Crée un nouvel auteur
    @Post("/")
    @Security("jwt", ["create/author"])
    public async createAuthor(
        @Body() requestBody: AuthorDTO
    ): Promise<AuthorDTO> {
        const {firstName, lastName} = requestBody;
        return authorService.createAuthor(firstName, lastName);
    }

    // Met à jour un auteur par ID
    @Patch("{id}")
    @Security("jwt", ["update/author"])
    public async updateAuthor(
        @Path() id: number,
        @Body() requestBody: AuthorDTO
    ): Promise<AuthorDTO | null> {
        const {firstName, lastName} = requestBody;
        return authorService.updateAuthor(id, firstName, lastName);
    }

    // Supprime un auteur par ID
    @Delete("{id}")
    @Security("jwt", ["delete/author"])
    public async deleteAuthor(@Path() id: number): Promise<void> {
        await authorService.deleteAuthor(id);
    }
}
