import type { NitradoResponse } from "./types";
import { url } from "../../../constants/base";

export async function search(secret: string, id: number) {
  const response = await fetch(
    url + `/services/${id}/gameservers/games/players`,
    {
      headers: {
        authorization: `Bearer ${secret}`,
      },
    },
  );

  return (await response.json()) as NitradoResponse;
}
