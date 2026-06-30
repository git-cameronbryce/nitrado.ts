import type { NitradoResponse } from "./types";
import { url } from "../../../../constants/base";

export async function restart(secret: string, id: number) {
  const response = await fetch(url + `/services/${id}/gameservers/restart`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${secret}`,
      "Content-Type": "application/json",
    },
  });

  return (await response.json()) as NitradoResponse;
}

export async function stop(secret: string, id: number) {
  const response = await fetch(url + `/services/${id}/gameservers/stop`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${secret}`,
      "Content-Type": "application/json",
    },
  });

  return (await response.json()) as NitradoResponse;
}
