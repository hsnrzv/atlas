/** The signed-in person as far as the client needs it (`GET /me`, atlas-microservices bff-session.md §3.2). */
export interface AtlasUser {
  /** The `name` claim of the identity provider; `null` if it has none (always for the local development identity). */
  readonly displayName: string | null;
}
