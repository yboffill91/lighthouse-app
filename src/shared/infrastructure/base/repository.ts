import { FetchClient } from "../http/fetch-client";

/**
 * Clase base de todos los repositorios.
 *
 * Reglas:
 * - Cada repositorio concreto se exporta como singleton.
 * - Los métodos usan `this.http` y devuelven modelos casteados desde su DTO.
 * - No depende de React ni de Next.
 */
export abstract class Repository {
  protected readonly http: FetchClient;

  protected constructor(http: FetchClient = new FetchClient()) {
    this.http = http;
  }
}
