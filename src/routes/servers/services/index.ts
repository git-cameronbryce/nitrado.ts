import { get } from "./action";

export class ServicesRouter {
  constructor(private readonly secret: string) {}

  get() {
    return get(this.secret);
  }
}
