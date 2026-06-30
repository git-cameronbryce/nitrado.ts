export interface NitradoResponse {
  data: {
    services: Service[];
  };
}

interface Service {
  id: number;
  status: string;

  details: {
    address: string;
    folder_short: string;
  };

  suspending_in: number;
}
