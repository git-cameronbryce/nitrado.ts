import { restart, stop } from "./manage/action";
import { get } from "./search/action";

export class GameserverRouter {
  constructor(private readonly secret: string) {}

  restart(id: number) {
    return restart(this.secret, id);
  }

  stop(id: number) {
    return stop(this.secret, id);
  }

  get(id: number) {
    return get(this.secret, id);
  }
}
