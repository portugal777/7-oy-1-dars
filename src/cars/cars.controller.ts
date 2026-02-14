import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common";
import { CarsService } from "./cars.service";
import { CreateCarDto } from "./dto/cars-create.dto";

@Controller("cars")
export class CarsController {
  constructor(
    private readonly carsService: CarsService,
  ) {}

  @Get("get_all_cars")
  getAllCars() {
    return this.carsService.getAllCars();
  }

  @Get(":id")
  getOneCar(@Param("id") id: number) {
    return this.carsService.getOneCar(id);
  }

  @Post("create_car")
  createCar(@Body() car: CreateCarDto) {
    return this.carsService.createCar(car);
  }

  @Patch(":id")
  updateCar(
    @Param("id") id: number,
    @Body() updateCarDto: CreateCarDto,
  ) {
    return this.carsService.updateCar(
      id,
      updateCarDto,
    );
  }

  @Delete("delete_car/:id")
  deleteCar(@Param("id") id: number) {
    return this.carsService.deleteCar(id);
  }
}
