import { GameserverRouter } from "./routes/servers/gameserver";
import { ServicesRouter } from "./routes/servers/services";
import { TokenRouter } from "./routes/servers/token";

import { PlayersRouter } from "./routes/players";

class NitradoClient {
  public gameservers: GameserverRouter;
  public services: ServicesRouter;
  public players: PlayersRouter;
  public token: TokenRouter;

  constructor(private readonly secret: string) {
    this.gameservers = new GameserverRouter(secret);
    this.services = new ServicesRouter(secret);
    this.players = new PlayersRouter(secret);
    this.token = new TokenRouter(secret);
  }
}
