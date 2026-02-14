import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateFootballPlayerDto } from "./dto/football_players-create.dto";

@Injectable()
export class FootballPlayersService {
  private footballPlayers: CreateFootballPlayerDto[] = [
    {
      id: 1,
      name: "Lionel Messi",
      age: 39,
    },
    {
      id: 2,
      name: "Cristiano Ronaldo",
      age: 41,
    },
    {
      id: 3,
      name: "Neymar",
      age: 35,
    },
  ];

  async getAllFootballPlayers() {
    return this.footballPlayers;
  }

  async getOneFootballPlayer(
    id: number,
  ): Promise<CreateFootballPlayerDto | NotFoundException> {
    const player = this.footballPlayers.find((player) => player.id === +id);

    return player ? player : new NotFoundException();
  }

  async createFootballPlayer(
    player: CreateFootballPlayerDto,
  ): Promise<CreateFootballPlayerDto[]> {
    this.footballPlayers.push(player);

    return this.footballPlayers;
  }

  async updateFootballPlayer(
    id: number,
    updateFootballPlayerDto: CreateFootballPlayerDto,
  ): Promise<CreateFootballPlayerDto[]> {
    const player = this.footballPlayers.find((player) => player.id === +id);

    if (!player) throw new NotFoundException();

    player.id = updateFootballPlayerDto.id ?? player.id;
    player.name = updateFootballPlayerDto.name ?? player.name;
    player.age = updateFootballPlayerDto.age ?? player.age;

    return this.footballPlayers;
  }

  async deleteFootballPlayer(id: number): Promise<CreateFootballPlayerDto[]> {
    const playerIndex = this.footballPlayers.findIndex(
      (player) => player.id === +id,
    );

    if (playerIndex === -1) throw new NotFoundException();

    this.footballPlayers.splice(playerIndex, 1);

    return this.footballPlayers;
  }
}
