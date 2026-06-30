export interface NitradoResponse {
  data: {
    gameserver: Gameserver;
  };
}

interface Gameserver {
  status: string;

  game_specific: {
    path: string;
    log_files: string[];
  };

  query: {
    server_name: string;
    player_current: number;
    player_max: number;
  };
}
