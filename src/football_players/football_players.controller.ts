import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common";
import { FootballPlayersService } from "./football_players.service";
import { CreateFootballPlayerDto } from "./dto/football_players-create.dto";

@Controller("football")
export class FootballPlayersController {
  constructor(
    private readonly footballPlayersService: FootballPlayersService,
  ) {}

  @Get("get_all_players")
  getAllFootballPlayers() {
    return this.footballPlayersService.getAllFootballPlayers();
  }

  @Get(":id")
  getOneFootballPlayer(@Param("id") id: number) {
    return this.footballPlayersService.getOneFootballPlayer(id);
  }

  @Post("create_player")
  createFootballPlayer(@Body() player: CreateFootballPlayerDto) {
    return this.footballPlayersService.createFootballPlayer(player);
  }

  @Patch(":id")
  updateFootballPlayer(
    @Param("id") id: number,
    @Body() updateFootballPlayerDto: CreateFootballPlayerDto,
  ) {
    return this.footballPlayersService.updateFootballPlayer(
      id,
      updateFootballPlayerDto,
    );
  }

  @Delete("delete_player/:id")
  deleteFootballPlayer(@Param("id") id: number) {
    return this.footballPlayersService.deleteFootballPlayer(id);
  }
}
