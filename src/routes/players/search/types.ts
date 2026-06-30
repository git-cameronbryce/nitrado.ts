export interface NitradoResponse {
  data: {
    players: Players[];
  };
}

interface Players {
  last_online: string;
  online: boolean;
  name: string;
  id: string;
}
