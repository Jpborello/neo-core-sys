export type Profile = {
  id: string;
  name: string;
  catalog: boolean;
  bots: { id: string; name: string; instructions: string; enabled: boolean }[];
  lines: string[];
};
