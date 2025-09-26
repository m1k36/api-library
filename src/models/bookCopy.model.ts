import {Model, DataTypes} from "sequelize";
import sequelize from "../config/database";
import {Book} from "./book.model"; // Connexion à la base de données

export interface BookCopyAttributes {
    id?: number;
    bookId: number;
    available: boolean;
    state: number;
}

export class BookCopy
    extends Model<BookCopyAttributes>
    implements BookCopyAttributes {
    public id!: number;
    public bookId!: number;
    public available!: boolean;
    public state!: number;
}

BookCopy.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        bookId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: "book_id",
        },
        available: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true,
        },
        state: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    },
    {
        sequelize,
        tableName: "BookCopy",
    }
);

BookCopy.belongsTo(Book, {foreignKey: "bookId", as: "book"});
Book.hasMany(BookCopy, {foreignKey: "bookId", as: "copies"});