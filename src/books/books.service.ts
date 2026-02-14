import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateBookDto } from "./dto/book-create.dto";

@Injectable()
export class BooksService {
  private library: CreateBookDto[] = [
    {
      id: 1,
      title: "The Lord of the Rings",
      author: "J.R.R. Tolkien",
    },
    {
      id: 2,
      title: "The Hobbit",
      author: "J.R.R. Tolkien",
    },
    {
      id: 3,
      title: "The Silmarillion",
      author: "J.R.R. Tolkien",
    },
  ];

  // get all books

  async getAllBooks() {
    return this.library;
  }

  // get one book

  async getOneBook(id: number): Promise<CreateBookDto> {
    const book = this.library.find((book) => book.id === Number(id));

    if (!book) throw new NotFoundException("Book not found");

    return book;
  }

  // create book

  async createBook(book: CreateBookDto): Promise<{ message: string }> {
    this.library.push(book);

    return { message: "Book created" };
  }

  // update book

  async updateBook(
    id: number,
    book: CreateBookDto,
  ): Promise<CreateBookDto> {
    const boookIndex = this.library.findIndex((book) => book.id === Number(id));

    if (boookIndex === -1) throw new NotFoundException("Book not found");

    this.library[boookIndex] = {
      ...this.library[boookIndex],
      ...book,
    };

    return this.library[boookIndex];
  }

  // deelete book

  async deleteBook(
    id: number,
  ): Promise<{ message: string }> {
    const boookIndex = this.library.findIndex((book) => book.id === Number(id));

    if (boookIndex === -1) throw new NotFoundException("Book not found");

    this.library.splice(boookIndex, 1);

    return { message: "Book deleted" };
  }
}
