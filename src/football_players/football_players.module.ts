import { Module } from "@nestjs/common";
import { FootballPlayersController } from "./football_players.controller";
import { FootballPlayersService } from "./football_players.service";

@Module({
  imports: [],
  controllers: [FootballPlayersController],
  providers: [FootballPlayersService],
  exports: [],
})
export class FootballPlayersModule {}
