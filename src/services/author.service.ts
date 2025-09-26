import {Author} from "../models/author.model";
import {Book} from "../models/book.model";
import {CustomError} from "../middlewares/errorHandler";

export class AuthorService {
    // Récupère tous les auteurs
    public async getAllAuthors(): Promise<Author[]> {
        return Author.findAll();
    }

    // Récupère un auteur par ID
    public async getAuthorById(id: number): Promise<Author | null> {
        return Author.findByPk(id);
    }

    // Récupère un auteur par ID avec ses livres
    public async getAuthorBooksById(id: number): Promise<Author | null> {
        return Author.findByPk(id, {
            include: [{
                model: Book,
                as: "books"
            }]
        });
    }

    // Crée un nouvel auteur
    public async createAuthor(
        firstName: string,
        lastName: string
    ): Promise<Author> {
        return Author.create({firstName: firstName, lastName: lastName});
    }

    // Met à jour un auteur
    public async updateAuthor(
        id: number,
        firstName?: string,
        lastName?: string
    ): Promise<Author | null> {
        const author = await Author.findByPk(id);
        if (author) {
            if (firstName) author.firstName = firstName;
            if (lastName) author.lastName = lastName;
            await author.save();
            return author;
        }
        return null;
    }

    // Supprime un auteur par ID
    public async deleteAuthor(id: number): Promise<void> {
        const author = await Author.findByPk(id);
        const books = await Book.findAll({where: {authorId: id}});
        if (author) {
            if (books.length === 0) await author.destroy();
            else {
                const error: CustomError = new Error("Cannot delete author with existing books");
                error.status = 400;
                throw error;
            }
        } else {
            const error: CustomError = new Error(`Author with id ${id} not found`);
            error.status = 404;
            throw error;
        }
    }
}

export const authorService = new AuthorService();
