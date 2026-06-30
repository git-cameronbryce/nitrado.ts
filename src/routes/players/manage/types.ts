export interface NitradoResponse {
  data: {
    message: string;
    data: {
      identifier: string[];
    };
  };
}
