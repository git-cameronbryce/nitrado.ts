import { ban, unban } from "./manage/action";
import { search } from "./search/action";

export class PlayersRouter {
  constructor(private readonly secret: string) {}

  search(id: number) {
    return search(this.secret, id);
  }

  unban(id: number, uname: string) {
    return unban(this.secret, id, uname);
  }

  ban(id: number, uname: string) {
    return ban(this.secret, id, uname);
  }
}
