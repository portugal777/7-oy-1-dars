import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common";
import { BooksService } from "./books.service";
import { CreateBookDto } from "./dto/book-create.dto";

@Controller("library")
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  getBooks() {
    return this.booksService.getAllBooks();
  }

  @Get(":id")
  getBook(@Param("id") id: number) {
    return this.booksService.getOneBook(id);
  }

  @Post()
  createBook(@Body() book: CreateBookDto) {
    return this.booksService.createBook(book);
  }

  @Patch(":id")
  updateBook(@Param("id") id: number, @Body() book: CreateBookDto) {
    return this.booksService.updateBook(id, book);
  }

  @Delete(":id")
  deleteBook(@Param("id") id: number) {
    return this.booksService.deleteBook(id);
  }
}
