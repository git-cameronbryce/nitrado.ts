import type { NitradoResponse } from "./types";
import { url } from "../../../constants/base";

export async function unban(secret: string, id: number, uname: string) {
  const response = await fetch(
    url + `/services/${id}/gameservers/games/banlist`,
    {
      method: "DELETE",
      headers: {
        authorization: `Bearer ${secret}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ identifier: uname }),
    },
  );

  return (await response.json()) as NitradoResponse;
}

export async function ban(secret: string, id: number, uname: string) {
  const response = await fetch(
    url + `/services/${id}/gameservers/games/banlist`,
    {
      method: "POST",
      headers: {
        authorization: `Bearer ${secret}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ identifier: uname }),
    },
  );

  return (await response.json()) as NitradoResponse;
}
