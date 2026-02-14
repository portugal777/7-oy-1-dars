import { CreateCarDto } from "./cars-create.dto";
import { PartialType } from "@nestjs/mapped-types";

export class UpdateCarDto extends PartialType(
  CreateCarDto,
) {}
