import type { NitradoResponse } from "./types";
import { url } from "../../../constants/base";

export async function get(secret: string) {
  const response = await fetch(url + "/services", {
    headers: {
      authorization: `Bearer ${secret}`,
    },
  });

  return (await response.json()) as NitradoResponse;
}
