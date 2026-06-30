import type { NitradoResponse } from "./types";
import { url } from "../../../../constants/base";

export async function get(secret: string, id: number) {
  const response = await fetch(url + `/services/${id}/gameservers`, {
    headers: {
      authorization: `Bearer ${secret}`,
    },
  });

  return (await response.json()) as NitradoResponse;
}
