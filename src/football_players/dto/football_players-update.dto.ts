import { CreateFootballPlayerDto } from "./football_players-create.dto";
import { PartialType } from "@nestjs/mapped-types";

export class UpdateFootballPlayerDto extends PartialType(
  CreateFootballPlayerDto,
) {}
