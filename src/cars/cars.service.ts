import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateCarDto } from "./dto/cars-create.dto";

@Injectable()
export class CarsService {
  private cars: CreateCarDto[] = [
    {
      id: 1,
      model: "Toyota Camry",
      year: 2020,
    },
    {
      id: 2,
      model: "Honda Civic",
      year: 2019,
    },
    {
      id: 3,
      model: "Ford Mustang",
      year: 2021,
    },
  ];

  async getAllCars() {
    return this.cars;
  }

  async getOneCar(
    id: number,
  ): Promise<CreateCarDto | NotFoundException> {
    const car = this.cars.find((car) => car.id === +id);

    return car ? car : new NotFoundException();
  }

  async createCar(
    car: CreateCarDto,
  ): Promise<CreateCarDto[]> {
    this.cars.push(car);

    return this.cars;
  }

  async updateCar(
    id: number,
    updateCarDto: CreateCarDto,
  ): Promise<CreateCarDto[]> {
    const car = this.cars.find((car) => car.id === +id);

    if (!car) throw new NotFoundException();

    car.id = updateCarDto.id ?? car.id;
    car.model = updateCarDto.model ?? car.model;
    car.year = updateCarDto.year ?? car.year;

    return this.cars;
  }

  async deleteCar(id: number): Promise<CreateCarDto[]> {
    const carIndex = this.cars.findIndex(
      (car) => car.id === +id,
    );

    if (carIndex === -1) throw new NotFoundException();

    this.cars.splice(carIndex, 1);

    return this.cars;
  }
}
