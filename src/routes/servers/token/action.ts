import type { NitradoResponse } from "./types";

export async function get(secret: string) {
  const response = await fetch("https://oauth.nitrado.net/token", {
    headers: {
      authorization: `Bearer ${secret}`,
    },
  });

  return (await response.json()) as NitradoResponse;
}
