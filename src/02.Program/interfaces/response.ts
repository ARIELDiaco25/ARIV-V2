import type { Transfer } from "./data";

export interface TransfersResponse {
  codigo: string;
  mensaje: string;
  total: number;
  data: Transfer[];
}
