import { get } from "./action";

export class TokenRouter {
  constructor(private readonly secret: string) {}

  get() {
    return get(this.secret);
  }
}
