export interface NitradoResponse {
  data: {
    token: Token;
  };
}

interface Token {
  scopes: string[];
}
