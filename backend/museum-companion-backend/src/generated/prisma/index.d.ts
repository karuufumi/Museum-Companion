
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Artist
 * 
 */
export type Artist = $Result.DefaultSelection<Prisma.$ArtistPayload>
/**
 * Model Artwork
 * 
 */
export type Artwork = $Result.DefaultSelection<Prisma.$ArtworkPayload>
/**
 * Model MuseumRoom
 * 
 */
export type MuseumRoom = $Result.DefaultSelection<Prisma.$MuseumRoomPayload>
/**
 * Model MuseumCollection
 * 
 */
export type MuseumCollection = $Result.DefaultSelection<Prisma.$MuseumCollectionPayload>
/**
 * Model Tour
 * 
 */
export type Tour = $Result.DefaultSelection<Prisma.$TourPayload>
/**
 * Model TourArtwork
 * 
 */
export type TourArtwork = $Result.DefaultSelection<Prisma.$TourArtworkPayload>
/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model SavedArtwork
 * 
 */
export type SavedArtwork = $Result.DefaultSelection<Prisma.$SavedArtworkPayload>
/**
 * Model SavedTour
 * 
 */
export type SavedTour = $Result.DefaultSelection<Prisma.$SavedTourPayload>
/**
 * Model AssistantConversation
 * 
 */
export type AssistantConversation = $Result.DefaultSelection<Prisma.$AssistantConversationPayload>
/**
 * Model AssistantMessage
 * 
 */
export type AssistantMessage = $Result.DefaultSelection<Prisma.$AssistantMessagePayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Artists
 * const artists = await prisma.artist.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Artists
   * const artists = await prisma.artist.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.artist`: Exposes CRUD operations for the **Artist** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Artists
    * const artists = await prisma.artist.findMany()
    * ```
    */
  get artist(): Prisma.ArtistDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.artwork`: Exposes CRUD operations for the **Artwork** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Artworks
    * const artworks = await prisma.artwork.findMany()
    * ```
    */
  get artwork(): Prisma.ArtworkDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.museumRoom`: Exposes CRUD operations for the **MuseumRoom** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MuseumRooms
    * const museumRooms = await prisma.museumRoom.findMany()
    * ```
    */
  get museumRoom(): Prisma.MuseumRoomDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.museumCollection`: Exposes CRUD operations for the **MuseumCollection** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MuseumCollections
    * const museumCollections = await prisma.museumCollection.findMany()
    * ```
    */
  get museumCollection(): Prisma.MuseumCollectionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.tour`: Exposes CRUD operations for the **Tour** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Tours
    * const tours = await prisma.tour.findMany()
    * ```
    */
  get tour(): Prisma.TourDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.tourArtwork`: Exposes CRUD operations for the **TourArtwork** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TourArtworks
    * const tourArtworks = await prisma.tourArtwork.findMany()
    * ```
    */
  get tourArtwork(): Prisma.TourArtworkDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.savedArtwork`: Exposes CRUD operations for the **SavedArtwork** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SavedArtworks
    * const savedArtworks = await prisma.savedArtwork.findMany()
    * ```
    */
  get savedArtwork(): Prisma.SavedArtworkDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.savedTour`: Exposes CRUD operations for the **SavedTour** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SavedTours
    * const savedTours = await prisma.savedTour.findMany()
    * ```
    */
  get savedTour(): Prisma.SavedTourDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.assistantConversation`: Exposes CRUD operations for the **AssistantConversation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AssistantConversations
    * const assistantConversations = await prisma.assistantConversation.findMany()
    * ```
    */
  get assistantConversation(): Prisma.AssistantConversationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.assistantMessage`: Exposes CRUD operations for the **AssistantMessage** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AssistantMessages
    * const assistantMessages = await prisma.assistantMessage.findMany()
    * ```
    */
  get assistantMessage(): Prisma.AssistantMessageDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.8.0
   * Query Engine version: 3c6e192761c0362d496ed980de936e2f3cebcd3a
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Artist: 'Artist',
    Artwork: 'Artwork',
    MuseumRoom: 'MuseumRoom',
    MuseumCollection: 'MuseumCollection',
    Tour: 'Tour',
    TourArtwork: 'TourArtwork',
    User: 'User',
    SavedArtwork: 'SavedArtwork',
    SavedTour: 'SavedTour',
    AssistantConversation: 'AssistantConversation',
    AssistantMessage: 'AssistantMessage'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "artist" | "artwork" | "museumRoom" | "museumCollection" | "tour" | "tourArtwork" | "user" | "savedArtwork" | "savedTour" | "assistantConversation" | "assistantMessage"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Artist: {
        payload: Prisma.$ArtistPayload<ExtArgs>
        fields: Prisma.ArtistFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ArtistFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ArtistFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistPayload>
          }
          findFirst: {
            args: Prisma.ArtistFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ArtistFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistPayload>
          }
          findMany: {
            args: Prisma.ArtistFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistPayload>[]
          }
          create: {
            args: Prisma.ArtistCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistPayload>
          }
          createMany: {
            args: Prisma.ArtistCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ArtistCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistPayload>[]
          }
          delete: {
            args: Prisma.ArtistDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistPayload>
          }
          update: {
            args: Prisma.ArtistUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistPayload>
          }
          deleteMany: {
            args: Prisma.ArtistDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ArtistUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ArtistUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistPayload>[]
          }
          upsert: {
            args: Prisma.ArtistUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistPayload>
          }
          aggregate: {
            args: Prisma.ArtistAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateArtist>
          }
          groupBy: {
            args: Prisma.ArtistGroupByArgs<ExtArgs>
            result: $Utils.Optional<ArtistGroupByOutputType>[]
          }
          count: {
            args: Prisma.ArtistCountArgs<ExtArgs>
            result: $Utils.Optional<ArtistCountAggregateOutputType> | number
          }
        }
      }
      Artwork: {
        payload: Prisma.$ArtworkPayload<ExtArgs>
        fields: Prisma.ArtworkFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ArtworkFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtworkPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ArtworkFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtworkPayload>
          }
          findFirst: {
            args: Prisma.ArtworkFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtworkPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ArtworkFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtworkPayload>
          }
          findMany: {
            args: Prisma.ArtworkFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtworkPayload>[]
          }
          create: {
            args: Prisma.ArtworkCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtworkPayload>
          }
          createMany: {
            args: Prisma.ArtworkCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ArtworkCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtworkPayload>[]
          }
          delete: {
            args: Prisma.ArtworkDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtworkPayload>
          }
          update: {
            args: Prisma.ArtworkUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtworkPayload>
          }
          deleteMany: {
            args: Prisma.ArtworkDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ArtworkUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ArtworkUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtworkPayload>[]
          }
          upsert: {
            args: Prisma.ArtworkUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtworkPayload>
          }
          aggregate: {
            args: Prisma.ArtworkAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateArtwork>
          }
          groupBy: {
            args: Prisma.ArtworkGroupByArgs<ExtArgs>
            result: $Utils.Optional<ArtworkGroupByOutputType>[]
          }
          count: {
            args: Prisma.ArtworkCountArgs<ExtArgs>
            result: $Utils.Optional<ArtworkCountAggregateOutputType> | number
          }
        }
      }
      MuseumRoom: {
        payload: Prisma.$MuseumRoomPayload<ExtArgs>
        fields: Prisma.MuseumRoomFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MuseumRoomFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MuseumRoomPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MuseumRoomFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MuseumRoomPayload>
          }
          findFirst: {
            args: Prisma.MuseumRoomFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MuseumRoomPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MuseumRoomFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MuseumRoomPayload>
          }
          findMany: {
            args: Prisma.MuseumRoomFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MuseumRoomPayload>[]
          }
          create: {
            args: Prisma.MuseumRoomCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MuseumRoomPayload>
          }
          createMany: {
            args: Prisma.MuseumRoomCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MuseumRoomCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MuseumRoomPayload>[]
          }
          delete: {
            args: Prisma.MuseumRoomDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MuseumRoomPayload>
          }
          update: {
            args: Prisma.MuseumRoomUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MuseumRoomPayload>
          }
          deleteMany: {
            args: Prisma.MuseumRoomDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MuseumRoomUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MuseumRoomUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MuseumRoomPayload>[]
          }
          upsert: {
            args: Prisma.MuseumRoomUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MuseumRoomPayload>
          }
          aggregate: {
            args: Prisma.MuseumRoomAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMuseumRoom>
          }
          groupBy: {
            args: Prisma.MuseumRoomGroupByArgs<ExtArgs>
            result: $Utils.Optional<MuseumRoomGroupByOutputType>[]
          }
          count: {
            args: Prisma.MuseumRoomCountArgs<ExtArgs>
            result: $Utils.Optional<MuseumRoomCountAggregateOutputType> | number
          }
        }
      }
      MuseumCollection: {
        payload: Prisma.$MuseumCollectionPayload<ExtArgs>
        fields: Prisma.MuseumCollectionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MuseumCollectionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MuseumCollectionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MuseumCollectionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MuseumCollectionPayload>
          }
          findFirst: {
            args: Prisma.MuseumCollectionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MuseumCollectionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MuseumCollectionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MuseumCollectionPayload>
          }
          findMany: {
            args: Prisma.MuseumCollectionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MuseumCollectionPayload>[]
          }
          create: {
            args: Prisma.MuseumCollectionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MuseumCollectionPayload>
          }
          createMany: {
            args: Prisma.MuseumCollectionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MuseumCollectionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MuseumCollectionPayload>[]
          }
          delete: {
            args: Prisma.MuseumCollectionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MuseumCollectionPayload>
          }
          update: {
            args: Prisma.MuseumCollectionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MuseumCollectionPayload>
          }
          deleteMany: {
            args: Prisma.MuseumCollectionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MuseumCollectionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MuseumCollectionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MuseumCollectionPayload>[]
          }
          upsert: {
            args: Prisma.MuseumCollectionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MuseumCollectionPayload>
          }
          aggregate: {
            args: Prisma.MuseumCollectionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMuseumCollection>
          }
          groupBy: {
            args: Prisma.MuseumCollectionGroupByArgs<ExtArgs>
            result: $Utils.Optional<MuseumCollectionGroupByOutputType>[]
          }
          count: {
            args: Prisma.MuseumCollectionCountArgs<ExtArgs>
            result: $Utils.Optional<MuseumCollectionCountAggregateOutputType> | number
          }
        }
      }
      Tour: {
        payload: Prisma.$TourPayload<ExtArgs>
        fields: Prisma.TourFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TourFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TourFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourPayload>
          }
          findFirst: {
            args: Prisma.TourFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TourFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourPayload>
          }
          findMany: {
            args: Prisma.TourFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourPayload>[]
          }
          create: {
            args: Prisma.TourCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourPayload>
          }
          createMany: {
            args: Prisma.TourCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TourCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourPayload>[]
          }
          delete: {
            args: Prisma.TourDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourPayload>
          }
          update: {
            args: Prisma.TourUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourPayload>
          }
          deleteMany: {
            args: Prisma.TourDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TourUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TourUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourPayload>[]
          }
          upsert: {
            args: Prisma.TourUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourPayload>
          }
          aggregate: {
            args: Prisma.TourAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTour>
          }
          groupBy: {
            args: Prisma.TourGroupByArgs<ExtArgs>
            result: $Utils.Optional<TourGroupByOutputType>[]
          }
          count: {
            args: Prisma.TourCountArgs<ExtArgs>
            result: $Utils.Optional<TourCountAggregateOutputType> | number
          }
        }
      }
      TourArtwork: {
        payload: Prisma.$TourArtworkPayload<ExtArgs>
        fields: Prisma.TourArtworkFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TourArtworkFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourArtworkPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TourArtworkFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourArtworkPayload>
          }
          findFirst: {
            args: Prisma.TourArtworkFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourArtworkPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TourArtworkFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourArtworkPayload>
          }
          findMany: {
            args: Prisma.TourArtworkFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourArtworkPayload>[]
          }
          create: {
            args: Prisma.TourArtworkCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourArtworkPayload>
          }
          createMany: {
            args: Prisma.TourArtworkCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TourArtworkCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourArtworkPayload>[]
          }
          delete: {
            args: Prisma.TourArtworkDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourArtworkPayload>
          }
          update: {
            args: Prisma.TourArtworkUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourArtworkPayload>
          }
          deleteMany: {
            args: Prisma.TourArtworkDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TourArtworkUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TourArtworkUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourArtworkPayload>[]
          }
          upsert: {
            args: Prisma.TourArtworkUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourArtworkPayload>
          }
          aggregate: {
            args: Prisma.TourArtworkAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTourArtwork>
          }
          groupBy: {
            args: Prisma.TourArtworkGroupByArgs<ExtArgs>
            result: $Utils.Optional<TourArtworkGroupByOutputType>[]
          }
          count: {
            args: Prisma.TourArtworkCountArgs<ExtArgs>
            result: $Utils.Optional<TourArtworkCountAggregateOutputType> | number
          }
        }
      }
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      SavedArtwork: {
        payload: Prisma.$SavedArtworkPayload<ExtArgs>
        fields: Prisma.SavedArtworkFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SavedArtworkFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SavedArtworkPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SavedArtworkFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SavedArtworkPayload>
          }
          findFirst: {
            args: Prisma.SavedArtworkFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SavedArtworkPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SavedArtworkFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SavedArtworkPayload>
          }
          findMany: {
            args: Prisma.SavedArtworkFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SavedArtworkPayload>[]
          }
          create: {
            args: Prisma.SavedArtworkCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SavedArtworkPayload>
          }
          createMany: {
            args: Prisma.SavedArtworkCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SavedArtworkCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SavedArtworkPayload>[]
          }
          delete: {
            args: Prisma.SavedArtworkDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SavedArtworkPayload>
          }
          update: {
            args: Prisma.SavedArtworkUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SavedArtworkPayload>
          }
          deleteMany: {
            args: Prisma.SavedArtworkDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SavedArtworkUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SavedArtworkUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SavedArtworkPayload>[]
          }
          upsert: {
            args: Prisma.SavedArtworkUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SavedArtworkPayload>
          }
          aggregate: {
            args: Prisma.SavedArtworkAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSavedArtwork>
          }
          groupBy: {
            args: Prisma.SavedArtworkGroupByArgs<ExtArgs>
            result: $Utils.Optional<SavedArtworkGroupByOutputType>[]
          }
          count: {
            args: Prisma.SavedArtworkCountArgs<ExtArgs>
            result: $Utils.Optional<SavedArtworkCountAggregateOutputType> | number
          }
        }
      }
      SavedTour: {
        payload: Prisma.$SavedTourPayload<ExtArgs>
        fields: Prisma.SavedTourFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SavedTourFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SavedTourPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SavedTourFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SavedTourPayload>
          }
          findFirst: {
            args: Prisma.SavedTourFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SavedTourPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SavedTourFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SavedTourPayload>
          }
          findMany: {
            args: Prisma.SavedTourFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SavedTourPayload>[]
          }
          create: {
            args: Prisma.SavedTourCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SavedTourPayload>
          }
          createMany: {
            args: Prisma.SavedTourCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SavedTourCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SavedTourPayload>[]
          }
          delete: {
            args: Prisma.SavedTourDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SavedTourPayload>
          }
          update: {
            args: Prisma.SavedTourUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SavedTourPayload>
          }
          deleteMany: {
            args: Prisma.SavedTourDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SavedTourUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SavedTourUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SavedTourPayload>[]
          }
          upsert: {
            args: Prisma.SavedTourUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SavedTourPayload>
          }
          aggregate: {
            args: Prisma.SavedTourAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSavedTour>
          }
          groupBy: {
            args: Prisma.SavedTourGroupByArgs<ExtArgs>
            result: $Utils.Optional<SavedTourGroupByOutputType>[]
          }
          count: {
            args: Prisma.SavedTourCountArgs<ExtArgs>
            result: $Utils.Optional<SavedTourCountAggregateOutputType> | number
          }
        }
      }
      AssistantConversation: {
        payload: Prisma.$AssistantConversationPayload<ExtArgs>
        fields: Prisma.AssistantConversationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AssistantConversationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssistantConversationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AssistantConversationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssistantConversationPayload>
          }
          findFirst: {
            args: Prisma.AssistantConversationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssistantConversationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AssistantConversationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssistantConversationPayload>
          }
          findMany: {
            args: Prisma.AssistantConversationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssistantConversationPayload>[]
          }
          create: {
            args: Prisma.AssistantConversationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssistantConversationPayload>
          }
          createMany: {
            args: Prisma.AssistantConversationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AssistantConversationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssistantConversationPayload>[]
          }
          delete: {
            args: Prisma.AssistantConversationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssistantConversationPayload>
          }
          update: {
            args: Prisma.AssistantConversationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssistantConversationPayload>
          }
          deleteMany: {
            args: Prisma.AssistantConversationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AssistantConversationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AssistantConversationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssistantConversationPayload>[]
          }
          upsert: {
            args: Prisma.AssistantConversationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssistantConversationPayload>
          }
          aggregate: {
            args: Prisma.AssistantConversationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAssistantConversation>
          }
          groupBy: {
            args: Prisma.AssistantConversationGroupByArgs<ExtArgs>
            result: $Utils.Optional<AssistantConversationGroupByOutputType>[]
          }
          count: {
            args: Prisma.AssistantConversationCountArgs<ExtArgs>
            result: $Utils.Optional<AssistantConversationCountAggregateOutputType> | number
          }
        }
      }
      AssistantMessage: {
        payload: Prisma.$AssistantMessagePayload<ExtArgs>
        fields: Prisma.AssistantMessageFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AssistantMessageFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssistantMessagePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AssistantMessageFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssistantMessagePayload>
          }
          findFirst: {
            args: Prisma.AssistantMessageFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssistantMessagePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AssistantMessageFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssistantMessagePayload>
          }
          findMany: {
            args: Prisma.AssistantMessageFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssistantMessagePayload>[]
          }
          create: {
            args: Prisma.AssistantMessageCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssistantMessagePayload>
          }
          createMany: {
            args: Prisma.AssistantMessageCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AssistantMessageCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssistantMessagePayload>[]
          }
          delete: {
            args: Prisma.AssistantMessageDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssistantMessagePayload>
          }
          update: {
            args: Prisma.AssistantMessageUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssistantMessagePayload>
          }
          deleteMany: {
            args: Prisma.AssistantMessageDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AssistantMessageUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AssistantMessageUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssistantMessagePayload>[]
          }
          upsert: {
            args: Prisma.AssistantMessageUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssistantMessagePayload>
          }
          aggregate: {
            args: Prisma.AssistantMessageAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAssistantMessage>
          }
          groupBy: {
            args: Prisma.AssistantMessageGroupByArgs<ExtArgs>
            result: $Utils.Optional<AssistantMessageGroupByOutputType>[]
          }
          count: {
            args: Prisma.AssistantMessageCountArgs<ExtArgs>
            result: $Utils.Optional<AssistantMessageCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    artist?: ArtistOmit
    artwork?: ArtworkOmit
    museumRoom?: MuseumRoomOmit
    museumCollection?: MuseumCollectionOmit
    tour?: TourOmit
    tourArtwork?: TourArtworkOmit
    user?: UserOmit
    savedArtwork?: SavedArtworkOmit
    savedTour?: SavedTourOmit
    assistantConversation?: AssistantConversationOmit
    assistantMessage?: AssistantMessageOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type ArtistCountOutputType
   */

  export type ArtistCountOutputType = {
    artworks: number
  }

  export type ArtistCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artworks?: boolean | ArtistCountOutputTypeCountArtworksArgs
  }

  // Custom InputTypes
  /**
   * ArtistCountOutputType without action
   */
  export type ArtistCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistCountOutputType
     */
    select?: ArtistCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ArtistCountOutputType without action
   */
  export type ArtistCountOutputTypeCountArtworksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArtworkWhereInput
  }


  /**
   * Count Type ArtworkCountOutputType
   */

  export type ArtworkCountOutputType = {
    tours: number
    savedBy: number
  }

  export type ArtworkCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tours?: boolean | ArtworkCountOutputTypeCountToursArgs
    savedBy?: boolean | ArtworkCountOutputTypeCountSavedByArgs
  }

  // Custom InputTypes
  /**
   * ArtworkCountOutputType without action
   */
  export type ArtworkCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtworkCountOutputType
     */
    select?: ArtworkCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ArtworkCountOutputType without action
   */
  export type ArtworkCountOutputTypeCountToursArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TourArtworkWhereInput
  }

  /**
   * ArtworkCountOutputType without action
   */
  export type ArtworkCountOutputTypeCountSavedByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SavedArtworkWhereInput
  }


  /**
   * Count Type MuseumRoomCountOutputType
   */

  export type MuseumRoomCountOutputType = {
    artworks: number
  }

  export type MuseumRoomCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artworks?: boolean | MuseumRoomCountOutputTypeCountArtworksArgs
  }

  // Custom InputTypes
  /**
   * MuseumRoomCountOutputType without action
   */
  export type MuseumRoomCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumRoomCountOutputType
     */
    select?: MuseumRoomCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MuseumRoomCountOutputType without action
   */
  export type MuseumRoomCountOutputTypeCountArtworksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArtworkWhereInput
  }


  /**
   * Count Type MuseumCollectionCountOutputType
   */

  export type MuseumCollectionCountOutputType = {
    artworks: number
  }

  export type MuseumCollectionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artworks?: boolean | MuseumCollectionCountOutputTypeCountArtworksArgs
  }

  // Custom InputTypes
  /**
   * MuseumCollectionCountOutputType without action
   */
  export type MuseumCollectionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumCollectionCountOutputType
     */
    select?: MuseumCollectionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MuseumCollectionCountOutputType without action
   */
  export type MuseumCollectionCountOutputTypeCountArtworksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArtworkWhereInput
  }


  /**
   * Count Type TourCountOutputType
   */

  export type TourCountOutputType = {
    artworks: number
    savedBy: number
  }

  export type TourCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artworks?: boolean | TourCountOutputTypeCountArtworksArgs
    savedBy?: boolean | TourCountOutputTypeCountSavedByArgs
  }

  // Custom InputTypes
  /**
   * TourCountOutputType without action
   */
  export type TourCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourCountOutputType
     */
    select?: TourCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TourCountOutputType without action
   */
  export type TourCountOutputTypeCountArtworksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TourArtworkWhereInput
  }

  /**
   * TourCountOutputType without action
   */
  export type TourCountOutputTypeCountSavedByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SavedTourWhereInput
  }


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    savedArtworks: number
    savedTours: number
    conversations: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    savedArtworks?: boolean | UserCountOutputTypeCountSavedArtworksArgs
    savedTours?: boolean | UserCountOutputTypeCountSavedToursArgs
    conversations?: boolean | UserCountOutputTypeCountConversationsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountSavedArtworksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SavedArtworkWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountSavedToursArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SavedTourWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountConversationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AssistantConversationWhereInput
  }


  /**
   * Count Type AssistantConversationCountOutputType
   */

  export type AssistantConversationCountOutputType = {
    messages: number
  }

  export type AssistantConversationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    messages?: boolean | AssistantConversationCountOutputTypeCountMessagesArgs
  }

  // Custom InputTypes
  /**
   * AssistantConversationCountOutputType without action
   */
  export type AssistantConversationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantConversationCountOutputType
     */
    select?: AssistantConversationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AssistantConversationCountOutputType without action
   */
  export type AssistantConversationCountOutputTypeCountMessagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AssistantMessageWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Artist
   */

  export type AggregateArtist = {
    _count: ArtistCountAggregateOutputType | null
    _avg: ArtistAvgAggregateOutputType | null
    _sum: ArtistSumAggregateOutputType | null
    _min: ArtistMinAggregateOutputType | null
    _max: ArtistMaxAggregateOutputType | null
  }

  export type ArtistAvgAggregateOutputType = {
    birthYear: number | null
    deathYear: number | null
  }

  export type ArtistSumAggregateOutputType = {
    birthYear: number | null
    deathYear: number | null
  }

  export type ArtistMinAggregateOutputType = {
    id: string | null
    name: string | null
    birthYear: number | null
    deathYear: number | null
    nationality: string | null
    biography: string | null
    portraitImageUrl: string | null
  }

  export type ArtistMaxAggregateOutputType = {
    id: string | null
    name: string | null
    birthYear: number | null
    deathYear: number | null
    nationality: string | null
    biography: string | null
    portraitImageUrl: string | null
  }

  export type ArtistCountAggregateOutputType = {
    id: number
    name: number
    birthYear: number
    deathYear: number
    nationality: number
    biography: number
    portraitImageUrl: number
    _all: number
  }


  export type ArtistAvgAggregateInputType = {
    birthYear?: true
    deathYear?: true
  }

  export type ArtistSumAggregateInputType = {
    birthYear?: true
    deathYear?: true
  }

  export type ArtistMinAggregateInputType = {
    id?: true
    name?: true
    birthYear?: true
    deathYear?: true
    nationality?: true
    biography?: true
    portraitImageUrl?: true
  }

  export type ArtistMaxAggregateInputType = {
    id?: true
    name?: true
    birthYear?: true
    deathYear?: true
    nationality?: true
    biography?: true
    portraitImageUrl?: true
  }

  export type ArtistCountAggregateInputType = {
    id?: true
    name?: true
    birthYear?: true
    deathYear?: true
    nationality?: true
    biography?: true
    portraitImageUrl?: true
    _all?: true
  }

  export type ArtistAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Artist to aggregate.
     */
    where?: ArtistWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Artists to fetch.
     */
    orderBy?: ArtistOrderByWithRelationInput | ArtistOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ArtistWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Artists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Artists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Artists
    **/
    _count?: true | ArtistCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ArtistAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ArtistSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ArtistMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ArtistMaxAggregateInputType
  }

  export type GetArtistAggregateType<T extends ArtistAggregateArgs> = {
        [P in keyof T & keyof AggregateArtist]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateArtist[P]>
      : GetScalarType<T[P], AggregateArtist[P]>
  }




  export type ArtistGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArtistWhereInput
    orderBy?: ArtistOrderByWithAggregationInput | ArtistOrderByWithAggregationInput[]
    by: ArtistScalarFieldEnum[] | ArtistScalarFieldEnum
    having?: ArtistScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ArtistCountAggregateInputType | true
    _avg?: ArtistAvgAggregateInputType
    _sum?: ArtistSumAggregateInputType
    _min?: ArtistMinAggregateInputType
    _max?: ArtistMaxAggregateInputType
  }

  export type ArtistGroupByOutputType = {
    id: string
    name: string
    birthYear: number | null
    deathYear: number | null
    nationality: string | null
    biography: string | null
    portraitImageUrl: string | null
    _count: ArtistCountAggregateOutputType | null
    _avg: ArtistAvgAggregateOutputType | null
    _sum: ArtistSumAggregateOutputType | null
    _min: ArtistMinAggregateOutputType | null
    _max: ArtistMaxAggregateOutputType | null
  }

  type GetArtistGroupByPayload<T extends ArtistGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ArtistGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ArtistGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ArtistGroupByOutputType[P]>
            : GetScalarType<T[P], ArtistGroupByOutputType[P]>
        }
      >
    >


  export type ArtistSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    birthYear?: boolean
    deathYear?: boolean
    nationality?: boolean
    biography?: boolean
    portraitImageUrl?: boolean
    artworks?: boolean | Artist$artworksArgs<ExtArgs>
    _count?: boolean | ArtistCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["artist"]>

  export type ArtistSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    birthYear?: boolean
    deathYear?: boolean
    nationality?: boolean
    biography?: boolean
    portraitImageUrl?: boolean
  }, ExtArgs["result"]["artist"]>

  export type ArtistSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    birthYear?: boolean
    deathYear?: boolean
    nationality?: boolean
    biography?: boolean
    portraitImageUrl?: boolean
  }, ExtArgs["result"]["artist"]>

  export type ArtistSelectScalar = {
    id?: boolean
    name?: boolean
    birthYear?: boolean
    deathYear?: boolean
    nationality?: boolean
    biography?: boolean
    portraitImageUrl?: boolean
  }

  export type ArtistOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "birthYear" | "deathYear" | "nationality" | "biography" | "portraitImageUrl", ExtArgs["result"]["artist"]>
  export type ArtistInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artworks?: boolean | Artist$artworksArgs<ExtArgs>
    _count?: boolean | ArtistCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ArtistIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ArtistIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ArtistPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Artist"
    objects: {
      artworks: Prisma.$ArtworkPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      birthYear: number | null
      deathYear: number | null
      nationality: string | null
      biography: string | null
      portraitImageUrl: string | null
    }, ExtArgs["result"]["artist"]>
    composites: {}
  }

  type ArtistGetPayload<S extends boolean | null | undefined | ArtistDefaultArgs> = $Result.GetResult<Prisma.$ArtistPayload, S>

  type ArtistCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ArtistFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ArtistCountAggregateInputType | true
    }

  export interface ArtistDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Artist'], meta: { name: 'Artist' } }
    /**
     * Find zero or one Artist that matches the filter.
     * @param {ArtistFindUniqueArgs} args - Arguments to find a Artist
     * @example
     * // Get one Artist
     * const artist = await prisma.artist.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ArtistFindUniqueArgs>(args: SelectSubset<T, ArtistFindUniqueArgs<ExtArgs>>): Prisma__ArtistClient<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Artist that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ArtistFindUniqueOrThrowArgs} args - Arguments to find a Artist
     * @example
     * // Get one Artist
     * const artist = await prisma.artist.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ArtistFindUniqueOrThrowArgs>(args: SelectSubset<T, ArtistFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ArtistClient<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Artist that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistFindFirstArgs} args - Arguments to find a Artist
     * @example
     * // Get one Artist
     * const artist = await prisma.artist.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ArtistFindFirstArgs>(args?: SelectSubset<T, ArtistFindFirstArgs<ExtArgs>>): Prisma__ArtistClient<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Artist that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistFindFirstOrThrowArgs} args - Arguments to find a Artist
     * @example
     * // Get one Artist
     * const artist = await prisma.artist.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ArtistFindFirstOrThrowArgs>(args?: SelectSubset<T, ArtistFindFirstOrThrowArgs<ExtArgs>>): Prisma__ArtistClient<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Artists that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Artists
     * const artists = await prisma.artist.findMany()
     * 
     * // Get first 10 Artists
     * const artists = await prisma.artist.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const artistWithIdOnly = await prisma.artist.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ArtistFindManyArgs>(args?: SelectSubset<T, ArtistFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Artist.
     * @param {ArtistCreateArgs} args - Arguments to create a Artist.
     * @example
     * // Create one Artist
     * const Artist = await prisma.artist.create({
     *   data: {
     *     // ... data to create a Artist
     *   }
     * })
     * 
     */
    create<T extends ArtistCreateArgs>(args: SelectSubset<T, ArtistCreateArgs<ExtArgs>>): Prisma__ArtistClient<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Artists.
     * @param {ArtistCreateManyArgs} args - Arguments to create many Artists.
     * @example
     * // Create many Artists
     * const artist = await prisma.artist.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ArtistCreateManyArgs>(args?: SelectSubset<T, ArtistCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Artists and returns the data saved in the database.
     * @param {ArtistCreateManyAndReturnArgs} args - Arguments to create many Artists.
     * @example
     * // Create many Artists
     * const artist = await prisma.artist.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Artists and only return the `id`
     * const artistWithIdOnly = await prisma.artist.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ArtistCreateManyAndReturnArgs>(args?: SelectSubset<T, ArtistCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Artist.
     * @param {ArtistDeleteArgs} args - Arguments to delete one Artist.
     * @example
     * // Delete one Artist
     * const Artist = await prisma.artist.delete({
     *   where: {
     *     // ... filter to delete one Artist
     *   }
     * })
     * 
     */
    delete<T extends ArtistDeleteArgs>(args: SelectSubset<T, ArtistDeleteArgs<ExtArgs>>): Prisma__ArtistClient<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Artist.
     * @param {ArtistUpdateArgs} args - Arguments to update one Artist.
     * @example
     * // Update one Artist
     * const artist = await prisma.artist.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ArtistUpdateArgs>(args: SelectSubset<T, ArtistUpdateArgs<ExtArgs>>): Prisma__ArtistClient<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Artists.
     * @param {ArtistDeleteManyArgs} args - Arguments to filter Artists to delete.
     * @example
     * // Delete a few Artists
     * const { count } = await prisma.artist.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ArtistDeleteManyArgs>(args?: SelectSubset<T, ArtistDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Artists.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Artists
     * const artist = await prisma.artist.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ArtistUpdateManyArgs>(args: SelectSubset<T, ArtistUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Artists and returns the data updated in the database.
     * @param {ArtistUpdateManyAndReturnArgs} args - Arguments to update many Artists.
     * @example
     * // Update many Artists
     * const artist = await prisma.artist.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Artists and only return the `id`
     * const artistWithIdOnly = await prisma.artist.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ArtistUpdateManyAndReturnArgs>(args: SelectSubset<T, ArtistUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Artist.
     * @param {ArtistUpsertArgs} args - Arguments to update or create a Artist.
     * @example
     * // Update or create a Artist
     * const artist = await prisma.artist.upsert({
     *   create: {
     *     // ... data to create a Artist
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Artist we want to update
     *   }
     * })
     */
    upsert<T extends ArtistUpsertArgs>(args: SelectSubset<T, ArtistUpsertArgs<ExtArgs>>): Prisma__ArtistClient<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Artists.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistCountArgs} args - Arguments to filter Artists to count.
     * @example
     * // Count the number of Artists
     * const count = await prisma.artist.count({
     *   where: {
     *     // ... the filter for the Artists we want to count
     *   }
     * })
    **/
    count<T extends ArtistCountArgs>(
      args?: Subset<T, ArtistCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ArtistCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Artist.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ArtistAggregateArgs>(args: Subset<T, ArtistAggregateArgs>): Prisma.PrismaPromise<GetArtistAggregateType<T>>

    /**
     * Group by Artist.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ArtistGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ArtistGroupByArgs['orderBy'] }
        : { orderBy?: ArtistGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ArtistGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetArtistGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Artist model
   */
  readonly fields: ArtistFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Artist.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ArtistClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    artworks<T extends Artist$artworksArgs<ExtArgs> = {}>(args?: Subset<T, Artist$artworksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArtworkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Artist model
   */
  interface ArtistFieldRefs {
    readonly id: FieldRef<"Artist", 'String'>
    readonly name: FieldRef<"Artist", 'String'>
    readonly birthYear: FieldRef<"Artist", 'Int'>
    readonly deathYear: FieldRef<"Artist", 'Int'>
    readonly nationality: FieldRef<"Artist", 'String'>
    readonly biography: FieldRef<"Artist", 'String'>
    readonly portraitImageUrl: FieldRef<"Artist", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Artist findUnique
   */
  export type ArtistFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artist
     */
    omit?: ArtistOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistInclude<ExtArgs> | null
    /**
     * Filter, which Artist to fetch.
     */
    where: ArtistWhereUniqueInput
  }

  /**
   * Artist findUniqueOrThrow
   */
  export type ArtistFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artist
     */
    omit?: ArtistOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistInclude<ExtArgs> | null
    /**
     * Filter, which Artist to fetch.
     */
    where: ArtistWhereUniqueInput
  }

  /**
   * Artist findFirst
   */
  export type ArtistFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artist
     */
    omit?: ArtistOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistInclude<ExtArgs> | null
    /**
     * Filter, which Artist to fetch.
     */
    where?: ArtistWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Artists to fetch.
     */
    orderBy?: ArtistOrderByWithRelationInput | ArtistOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Artists.
     */
    cursor?: ArtistWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Artists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Artists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Artists.
     */
    distinct?: ArtistScalarFieldEnum | ArtistScalarFieldEnum[]
  }

  /**
   * Artist findFirstOrThrow
   */
  export type ArtistFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artist
     */
    omit?: ArtistOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistInclude<ExtArgs> | null
    /**
     * Filter, which Artist to fetch.
     */
    where?: ArtistWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Artists to fetch.
     */
    orderBy?: ArtistOrderByWithRelationInput | ArtistOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Artists.
     */
    cursor?: ArtistWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Artists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Artists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Artists.
     */
    distinct?: ArtistScalarFieldEnum | ArtistScalarFieldEnum[]
  }

  /**
   * Artist findMany
   */
  export type ArtistFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artist
     */
    omit?: ArtistOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistInclude<ExtArgs> | null
    /**
     * Filter, which Artists to fetch.
     */
    where?: ArtistWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Artists to fetch.
     */
    orderBy?: ArtistOrderByWithRelationInput | ArtistOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Artists.
     */
    cursor?: ArtistWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Artists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Artists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Artists.
     */
    distinct?: ArtistScalarFieldEnum | ArtistScalarFieldEnum[]
  }

  /**
   * Artist create
   */
  export type ArtistCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artist
     */
    omit?: ArtistOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistInclude<ExtArgs> | null
    /**
     * The data needed to create a Artist.
     */
    data: XOR<ArtistCreateInput, ArtistUncheckedCreateInput>
  }

  /**
   * Artist createMany
   */
  export type ArtistCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Artists.
     */
    data: ArtistCreateManyInput | ArtistCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Artist createManyAndReturn
   */
  export type ArtistCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Artist
     */
    omit?: ArtistOmit<ExtArgs> | null
    /**
     * The data used to create many Artists.
     */
    data: ArtistCreateManyInput | ArtistCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Artist update
   */
  export type ArtistUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artist
     */
    omit?: ArtistOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistInclude<ExtArgs> | null
    /**
     * The data needed to update a Artist.
     */
    data: XOR<ArtistUpdateInput, ArtistUncheckedUpdateInput>
    /**
     * Choose, which Artist to update.
     */
    where: ArtistWhereUniqueInput
  }

  /**
   * Artist updateMany
   */
  export type ArtistUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Artists.
     */
    data: XOR<ArtistUpdateManyMutationInput, ArtistUncheckedUpdateManyInput>
    /**
     * Filter which Artists to update
     */
    where?: ArtistWhereInput
    /**
     * Limit how many Artists to update.
     */
    limit?: number
  }

  /**
   * Artist updateManyAndReturn
   */
  export type ArtistUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Artist
     */
    omit?: ArtistOmit<ExtArgs> | null
    /**
     * The data used to update Artists.
     */
    data: XOR<ArtistUpdateManyMutationInput, ArtistUncheckedUpdateManyInput>
    /**
     * Filter which Artists to update
     */
    where?: ArtistWhereInput
    /**
     * Limit how many Artists to update.
     */
    limit?: number
  }

  /**
   * Artist upsert
   */
  export type ArtistUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artist
     */
    omit?: ArtistOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistInclude<ExtArgs> | null
    /**
     * The filter to search for the Artist to update in case it exists.
     */
    where: ArtistWhereUniqueInput
    /**
     * In case the Artist found by the `where` argument doesn't exist, create a new Artist with this data.
     */
    create: XOR<ArtistCreateInput, ArtistUncheckedCreateInput>
    /**
     * In case the Artist was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ArtistUpdateInput, ArtistUncheckedUpdateInput>
  }

  /**
   * Artist delete
   */
  export type ArtistDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artist
     */
    omit?: ArtistOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistInclude<ExtArgs> | null
    /**
     * Filter which Artist to delete.
     */
    where: ArtistWhereUniqueInput
  }

  /**
   * Artist deleteMany
   */
  export type ArtistDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Artists to delete
     */
    where?: ArtistWhereInput
    /**
     * Limit how many Artists to delete.
     */
    limit?: number
  }

  /**
   * Artist.artworks
   */
  export type Artist$artworksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artwork
     */
    select?: ArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artwork
     */
    omit?: ArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtworkInclude<ExtArgs> | null
    where?: ArtworkWhereInput
    orderBy?: ArtworkOrderByWithRelationInput | ArtworkOrderByWithRelationInput[]
    cursor?: ArtworkWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArtworkScalarFieldEnum | ArtworkScalarFieldEnum[]
  }

  /**
   * Artist without action
   */
  export type ArtistDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artist
     */
    omit?: ArtistOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistInclude<ExtArgs> | null
  }


  /**
   * Model Artwork
   */

  export type AggregateArtwork = {
    _count: ArtworkCountAggregateOutputType | null
    _min: ArtworkMinAggregateOutputType | null
    _max: ArtworkMaxAggregateOutputType | null
  }

  export type ArtworkMinAggregateOutputType = {
    id: string | null
    title: string | null
    imageUrl: string | null
    artistId: string | null
    roomId: string | null
    collectionId: string | null
    year: string | null
    medium: string | null
    dimensions: string | null
    description: string | null
    audioUrl: string | null
    qrCode: string | null
  }

  export type ArtworkMaxAggregateOutputType = {
    id: string | null
    title: string | null
    imageUrl: string | null
    artistId: string | null
    roomId: string | null
    collectionId: string | null
    year: string | null
    medium: string | null
    dimensions: string | null
    description: string | null
    audioUrl: string | null
    qrCode: string | null
  }

  export type ArtworkCountAggregateOutputType = {
    id: number
    title: number
    imageUrl: number
    artistId: number
    roomId: number
    collectionId: number
    year: number
    medium: number
    dimensions: number
    description: number
    audioUrl: number
    qrCode: number
    _all: number
  }


  export type ArtworkMinAggregateInputType = {
    id?: true
    title?: true
    imageUrl?: true
    artistId?: true
    roomId?: true
    collectionId?: true
    year?: true
    medium?: true
    dimensions?: true
    description?: true
    audioUrl?: true
    qrCode?: true
  }

  export type ArtworkMaxAggregateInputType = {
    id?: true
    title?: true
    imageUrl?: true
    artistId?: true
    roomId?: true
    collectionId?: true
    year?: true
    medium?: true
    dimensions?: true
    description?: true
    audioUrl?: true
    qrCode?: true
  }

  export type ArtworkCountAggregateInputType = {
    id?: true
    title?: true
    imageUrl?: true
    artistId?: true
    roomId?: true
    collectionId?: true
    year?: true
    medium?: true
    dimensions?: true
    description?: true
    audioUrl?: true
    qrCode?: true
    _all?: true
  }

  export type ArtworkAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Artwork to aggregate.
     */
    where?: ArtworkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Artworks to fetch.
     */
    orderBy?: ArtworkOrderByWithRelationInput | ArtworkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ArtworkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Artworks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Artworks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Artworks
    **/
    _count?: true | ArtworkCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ArtworkMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ArtworkMaxAggregateInputType
  }

  export type GetArtworkAggregateType<T extends ArtworkAggregateArgs> = {
        [P in keyof T & keyof AggregateArtwork]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateArtwork[P]>
      : GetScalarType<T[P], AggregateArtwork[P]>
  }




  export type ArtworkGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArtworkWhereInput
    orderBy?: ArtworkOrderByWithAggregationInput | ArtworkOrderByWithAggregationInput[]
    by: ArtworkScalarFieldEnum[] | ArtworkScalarFieldEnum
    having?: ArtworkScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ArtworkCountAggregateInputType | true
    _min?: ArtworkMinAggregateInputType
    _max?: ArtworkMaxAggregateInputType
  }

  export type ArtworkGroupByOutputType = {
    id: string
    title: string
    imageUrl: string | null
    artistId: string | null
    roomId: string | null
    collectionId: string | null
    year: string | null
    medium: string | null
    dimensions: string | null
    description: string | null
    audioUrl: string | null
    qrCode: string | null
    _count: ArtworkCountAggregateOutputType | null
    _min: ArtworkMinAggregateOutputType | null
    _max: ArtworkMaxAggregateOutputType | null
  }

  type GetArtworkGroupByPayload<T extends ArtworkGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ArtworkGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ArtworkGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ArtworkGroupByOutputType[P]>
            : GetScalarType<T[P], ArtworkGroupByOutputType[P]>
        }
      >
    >


  export type ArtworkSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    imageUrl?: boolean
    artistId?: boolean
    roomId?: boolean
    collectionId?: boolean
    year?: boolean
    medium?: boolean
    dimensions?: boolean
    description?: boolean
    audioUrl?: boolean
    qrCode?: boolean
    artist?: boolean | Artwork$artistArgs<ExtArgs>
    room?: boolean | Artwork$roomArgs<ExtArgs>
    collection?: boolean | Artwork$collectionArgs<ExtArgs>
    tours?: boolean | Artwork$toursArgs<ExtArgs>
    savedBy?: boolean | Artwork$savedByArgs<ExtArgs>
    _count?: boolean | ArtworkCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["artwork"]>

  export type ArtworkSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    imageUrl?: boolean
    artistId?: boolean
    roomId?: boolean
    collectionId?: boolean
    year?: boolean
    medium?: boolean
    dimensions?: boolean
    description?: boolean
    audioUrl?: boolean
    qrCode?: boolean
    artist?: boolean | Artwork$artistArgs<ExtArgs>
    room?: boolean | Artwork$roomArgs<ExtArgs>
    collection?: boolean | Artwork$collectionArgs<ExtArgs>
  }, ExtArgs["result"]["artwork"]>

  export type ArtworkSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    imageUrl?: boolean
    artistId?: boolean
    roomId?: boolean
    collectionId?: boolean
    year?: boolean
    medium?: boolean
    dimensions?: boolean
    description?: boolean
    audioUrl?: boolean
    qrCode?: boolean
    artist?: boolean | Artwork$artistArgs<ExtArgs>
    room?: boolean | Artwork$roomArgs<ExtArgs>
    collection?: boolean | Artwork$collectionArgs<ExtArgs>
  }, ExtArgs["result"]["artwork"]>

  export type ArtworkSelectScalar = {
    id?: boolean
    title?: boolean
    imageUrl?: boolean
    artistId?: boolean
    roomId?: boolean
    collectionId?: boolean
    year?: boolean
    medium?: boolean
    dimensions?: boolean
    description?: boolean
    audioUrl?: boolean
    qrCode?: boolean
  }

  export type ArtworkOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "title" | "imageUrl" | "artistId" | "roomId" | "collectionId" | "year" | "medium" | "dimensions" | "description" | "audioUrl" | "qrCode", ExtArgs["result"]["artwork"]>
  export type ArtworkInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artist?: boolean | Artwork$artistArgs<ExtArgs>
    room?: boolean | Artwork$roomArgs<ExtArgs>
    collection?: boolean | Artwork$collectionArgs<ExtArgs>
    tours?: boolean | Artwork$toursArgs<ExtArgs>
    savedBy?: boolean | Artwork$savedByArgs<ExtArgs>
    _count?: boolean | ArtworkCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ArtworkIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artist?: boolean | Artwork$artistArgs<ExtArgs>
    room?: boolean | Artwork$roomArgs<ExtArgs>
    collection?: boolean | Artwork$collectionArgs<ExtArgs>
  }
  export type ArtworkIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artist?: boolean | Artwork$artistArgs<ExtArgs>
    room?: boolean | Artwork$roomArgs<ExtArgs>
    collection?: boolean | Artwork$collectionArgs<ExtArgs>
  }

  export type $ArtworkPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Artwork"
    objects: {
      artist: Prisma.$ArtistPayload<ExtArgs> | null
      room: Prisma.$MuseumRoomPayload<ExtArgs> | null
      collection: Prisma.$MuseumCollectionPayload<ExtArgs> | null
      tours: Prisma.$TourArtworkPayload<ExtArgs>[]
      savedBy: Prisma.$SavedArtworkPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      title: string
      imageUrl: string | null
      artistId: string | null
      roomId: string | null
      collectionId: string | null
      year: string | null
      medium: string | null
      dimensions: string | null
      description: string | null
      audioUrl: string | null
      qrCode: string | null
    }, ExtArgs["result"]["artwork"]>
    composites: {}
  }

  type ArtworkGetPayload<S extends boolean | null | undefined | ArtworkDefaultArgs> = $Result.GetResult<Prisma.$ArtworkPayload, S>

  type ArtworkCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ArtworkFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ArtworkCountAggregateInputType | true
    }

  export interface ArtworkDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Artwork'], meta: { name: 'Artwork' } }
    /**
     * Find zero or one Artwork that matches the filter.
     * @param {ArtworkFindUniqueArgs} args - Arguments to find a Artwork
     * @example
     * // Get one Artwork
     * const artwork = await prisma.artwork.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ArtworkFindUniqueArgs>(args: SelectSubset<T, ArtworkFindUniqueArgs<ExtArgs>>): Prisma__ArtworkClient<$Result.GetResult<Prisma.$ArtworkPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Artwork that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ArtworkFindUniqueOrThrowArgs} args - Arguments to find a Artwork
     * @example
     * // Get one Artwork
     * const artwork = await prisma.artwork.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ArtworkFindUniqueOrThrowArgs>(args: SelectSubset<T, ArtworkFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ArtworkClient<$Result.GetResult<Prisma.$ArtworkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Artwork that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtworkFindFirstArgs} args - Arguments to find a Artwork
     * @example
     * // Get one Artwork
     * const artwork = await prisma.artwork.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ArtworkFindFirstArgs>(args?: SelectSubset<T, ArtworkFindFirstArgs<ExtArgs>>): Prisma__ArtworkClient<$Result.GetResult<Prisma.$ArtworkPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Artwork that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtworkFindFirstOrThrowArgs} args - Arguments to find a Artwork
     * @example
     * // Get one Artwork
     * const artwork = await prisma.artwork.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ArtworkFindFirstOrThrowArgs>(args?: SelectSubset<T, ArtworkFindFirstOrThrowArgs<ExtArgs>>): Prisma__ArtworkClient<$Result.GetResult<Prisma.$ArtworkPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Artworks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtworkFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Artworks
     * const artworks = await prisma.artwork.findMany()
     * 
     * // Get first 10 Artworks
     * const artworks = await prisma.artwork.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const artworkWithIdOnly = await prisma.artwork.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ArtworkFindManyArgs>(args?: SelectSubset<T, ArtworkFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArtworkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Artwork.
     * @param {ArtworkCreateArgs} args - Arguments to create a Artwork.
     * @example
     * // Create one Artwork
     * const Artwork = await prisma.artwork.create({
     *   data: {
     *     // ... data to create a Artwork
     *   }
     * })
     * 
     */
    create<T extends ArtworkCreateArgs>(args: SelectSubset<T, ArtworkCreateArgs<ExtArgs>>): Prisma__ArtworkClient<$Result.GetResult<Prisma.$ArtworkPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Artworks.
     * @param {ArtworkCreateManyArgs} args - Arguments to create many Artworks.
     * @example
     * // Create many Artworks
     * const artwork = await prisma.artwork.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ArtworkCreateManyArgs>(args?: SelectSubset<T, ArtworkCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Artworks and returns the data saved in the database.
     * @param {ArtworkCreateManyAndReturnArgs} args - Arguments to create many Artworks.
     * @example
     * // Create many Artworks
     * const artwork = await prisma.artwork.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Artworks and only return the `id`
     * const artworkWithIdOnly = await prisma.artwork.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ArtworkCreateManyAndReturnArgs>(args?: SelectSubset<T, ArtworkCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArtworkPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Artwork.
     * @param {ArtworkDeleteArgs} args - Arguments to delete one Artwork.
     * @example
     * // Delete one Artwork
     * const Artwork = await prisma.artwork.delete({
     *   where: {
     *     // ... filter to delete one Artwork
     *   }
     * })
     * 
     */
    delete<T extends ArtworkDeleteArgs>(args: SelectSubset<T, ArtworkDeleteArgs<ExtArgs>>): Prisma__ArtworkClient<$Result.GetResult<Prisma.$ArtworkPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Artwork.
     * @param {ArtworkUpdateArgs} args - Arguments to update one Artwork.
     * @example
     * // Update one Artwork
     * const artwork = await prisma.artwork.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ArtworkUpdateArgs>(args: SelectSubset<T, ArtworkUpdateArgs<ExtArgs>>): Prisma__ArtworkClient<$Result.GetResult<Prisma.$ArtworkPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Artworks.
     * @param {ArtworkDeleteManyArgs} args - Arguments to filter Artworks to delete.
     * @example
     * // Delete a few Artworks
     * const { count } = await prisma.artwork.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ArtworkDeleteManyArgs>(args?: SelectSubset<T, ArtworkDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Artworks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtworkUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Artworks
     * const artwork = await prisma.artwork.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ArtworkUpdateManyArgs>(args: SelectSubset<T, ArtworkUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Artworks and returns the data updated in the database.
     * @param {ArtworkUpdateManyAndReturnArgs} args - Arguments to update many Artworks.
     * @example
     * // Update many Artworks
     * const artwork = await prisma.artwork.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Artworks and only return the `id`
     * const artworkWithIdOnly = await prisma.artwork.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ArtworkUpdateManyAndReturnArgs>(args: SelectSubset<T, ArtworkUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArtworkPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Artwork.
     * @param {ArtworkUpsertArgs} args - Arguments to update or create a Artwork.
     * @example
     * // Update or create a Artwork
     * const artwork = await prisma.artwork.upsert({
     *   create: {
     *     // ... data to create a Artwork
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Artwork we want to update
     *   }
     * })
     */
    upsert<T extends ArtworkUpsertArgs>(args: SelectSubset<T, ArtworkUpsertArgs<ExtArgs>>): Prisma__ArtworkClient<$Result.GetResult<Prisma.$ArtworkPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Artworks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtworkCountArgs} args - Arguments to filter Artworks to count.
     * @example
     * // Count the number of Artworks
     * const count = await prisma.artwork.count({
     *   where: {
     *     // ... the filter for the Artworks we want to count
     *   }
     * })
    **/
    count<T extends ArtworkCountArgs>(
      args?: Subset<T, ArtworkCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ArtworkCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Artwork.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtworkAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ArtworkAggregateArgs>(args: Subset<T, ArtworkAggregateArgs>): Prisma.PrismaPromise<GetArtworkAggregateType<T>>

    /**
     * Group by Artwork.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtworkGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ArtworkGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ArtworkGroupByArgs['orderBy'] }
        : { orderBy?: ArtworkGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ArtworkGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetArtworkGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Artwork model
   */
  readonly fields: ArtworkFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Artwork.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ArtworkClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    artist<T extends Artwork$artistArgs<ExtArgs> = {}>(args?: Subset<T, Artwork$artistArgs<ExtArgs>>): Prisma__ArtistClient<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    room<T extends Artwork$roomArgs<ExtArgs> = {}>(args?: Subset<T, Artwork$roomArgs<ExtArgs>>): Prisma__MuseumRoomClient<$Result.GetResult<Prisma.$MuseumRoomPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    collection<T extends Artwork$collectionArgs<ExtArgs> = {}>(args?: Subset<T, Artwork$collectionArgs<ExtArgs>>): Prisma__MuseumCollectionClient<$Result.GetResult<Prisma.$MuseumCollectionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    tours<T extends Artwork$toursArgs<ExtArgs> = {}>(args?: Subset<T, Artwork$toursArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TourArtworkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    savedBy<T extends Artwork$savedByArgs<ExtArgs> = {}>(args?: Subset<T, Artwork$savedByArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SavedArtworkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Artwork model
   */
  interface ArtworkFieldRefs {
    readonly id: FieldRef<"Artwork", 'String'>
    readonly title: FieldRef<"Artwork", 'String'>
    readonly imageUrl: FieldRef<"Artwork", 'String'>
    readonly artistId: FieldRef<"Artwork", 'String'>
    readonly roomId: FieldRef<"Artwork", 'String'>
    readonly collectionId: FieldRef<"Artwork", 'String'>
    readonly year: FieldRef<"Artwork", 'String'>
    readonly medium: FieldRef<"Artwork", 'String'>
    readonly dimensions: FieldRef<"Artwork", 'String'>
    readonly description: FieldRef<"Artwork", 'String'>
    readonly audioUrl: FieldRef<"Artwork", 'String'>
    readonly qrCode: FieldRef<"Artwork", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Artwork findUnique
   */
  export type ArtworkFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artwork
     */
    select?: ArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artwork
     */
    omit?: ArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtworkInclude<ExtArgs> | null
    /**
     * Filter, which Artwork to fetch.
     */
    where: ArtworkWhereUniqueInput
  }

  /**
   * Artwork findUniqueOrThrow
   */
  export type ArtworkFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artwork
     */
    select?: ArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artwork
     */
    omit?: ArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtworkInclude<ExtArgs> | null
    /**
     * Filter, which Artwork to fetch.
     */
    where: ArtworkWhereUniqueInput
  }

  /**
   * Artwork findFirst
   */
  export type ArtworkFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artwork
     */
    select?: ArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artwork
     */
    omit?: ArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtworkInclude<ExtArgs> | null
    /**
     * Filter, which Artwork to fetch.
     */
    where?: ArtworkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Artworks to fetch.
     */
    orderBy?: ArtworkOrderByWithRelationInput | ArtworkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Artworks.
     */
    cursor?: ArtworkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Artworks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Artworks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Artworks.
     */
    distinct?: ArtworkScalarFieldEnum | ArtworkScalarFieldEnum[]
  }

  /**
   * Artwork findFirstOrThrow
   */
  export type ArtworkFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artwork
     */
    select?: ArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artwork
     */
    omit?: ArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtworkInclude<ExtArgs> | null
    /**
     * Filter, which Artwork to fetch.
     */
    where?: ArtworkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Artworks to fetch.
     */
    orderBy?: ArtworkOrderByWithRelationInput | ArtworkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Artworks.
     */
    cursor?: ArtworkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Artworks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Artworks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Artworks.
     */
    distinct?: ArtworkScalarFieldEnum | ArtworkScalarFieldEnum[]
  }

  /**
   * Artwork findMany
   */
  export type ArtworkFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artwork
     */
    select?: ArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artwork
     */
    omit?: ArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtworkInclude<ExtArgs> | null
    /**
     * Filter, which Artworks to fetch.
     */
    where?: ArtworkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Artworks to fetch.
     */
    orderBy?: ArtworkOrderByWithRelationInput | ArtworkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Artworks.
     */
    cursor?: ArtworkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Artworks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Artworks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Artworks.
     */
    distinct?: ArtworkScalarFieldEnum | ArtworkScalarFieldEnum[]
  }

  /**
   * Artwork create
   */
  export type ArtworkCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artwork
     */
    select?: ArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artwork
     */
    omit?: ArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtworkInclude<ExtArgs> | null
    /**
     * The data needed to create a Artwork.
     */
    data: XOR<ArtworkCreateInput, ArtworkUncheckedCreateInput>
  }

  /**
   * Artwork createMany
   */
  export type ArtworkCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Artworks.
     */
    data: ArtworkCreateManyInput | ArtworkCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Artwork createManyAndReturn
   */
  export type ArtworkCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artwork
     */
    select?: ArtworkSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Artwork
     */
    omit?: ArtworkOmit<ExtArgs> | null
    /**
     * The data used to create many Artworks.
     */
    data: ArtworkCreateManyInput | ArtworkCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtworkIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Artwork update
   */
  export type ArtworkUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artwork
     */
    select?: ArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artwork
     */
    omit?: ArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtworkInclude<ExtArgs> | null
    /**
     * The data needed to update a Artwork.
     */
    data: XOR<ArtworkUpdateInput, ArtworkUncheckedUpdateInput>
    /**
     * Choose, which Artwork to update.
     */
    where: ArtworkWhereUniqueInput
  }

  /**
   * Artwork updateMany
   */
  export type ArtworkUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Artworks.
     */
    data: XOR<ArtworkUpdateManyMutationInput, ArtworkUncheckedUpdateManyInput>
    /**
     * Filter which Artworks to update
     */
    where?: ArtworkWhereInput
    /**
     * Limit how many Artworks to update.
     */
    limit?: number
  }

  /**
   * Artwork updateManyAndReturn
   */
  export type ArtworkUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artwork
     */
    select?: ArtworkSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Artwork
     */
    omit?: ArtworkOmit<ExtArgs> | null
    /**
     * The data used to update Artworks.
     */
    data: XOR<ArtworkUpdateManyMutationInput, ArtworkUncheckedUpdateManyInput>
    /**
     * Filter which Artworks to update
     */
    where?: ArtworkWhereInput
    /**
     * Limit how many Artworks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtworkIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Artwork upsert
   */
  export type ArtworkUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artwork
     */
    select?: ArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artwork
     */
    omit?: ArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtworkInclude<ExtArgs> | null
    /**
     * The filter to search for the Artwork to update in case it exists.
     */
    where: ArtworkWhereUniqueInput
    /**
     * In case the Artwork found by the `where` argument doesn't exist, create a new Artwork with this data.
     */
    create: XOR<ArtworkCreateInput, ArtworkUncheckedCreateInput>
    /**
     * In case the Artwork was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ArtworkUpdateInput, ArtworkUncheckedUpdateInput>
  }

  /**
   * Artwork delete
   */
  export type ArtworkDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artwork
     */
    select?: ArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artwork
     */
    omit?: ArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtworkInclude<ExtArgs> | null
    /**
     * Filter which Artwork to delete.
     */
    where: ArtworkWhereUniqueInput
  }

  /**
   * Artwork deleteMany
   */
  export type ArtworkDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Artworks to delete
     */
    where?: ArtworkWhereInput
    /**
     * Limit how many Artworks to delete.
     */
    limit?: number
  }

  /**
   * Artwork.artist
   */
  export type Artwork$artistArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artist
     */
    omit?: ArtistOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistInclude<ExtArgs> | null
    where?: ArtistWhereInput
  }

  /**
   * Artwork.room
   */
  export type Artwork$roomArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumRoom
     */
    select?: MuseumRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumRoom
     */
    omit?: MuseumRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MuseumRoomInclude<ExtArgs> | null
    where?: MuseumRoomWhereInput
  }

  /**
   * Artwork.collection
   */
  export type Artwork$collectionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumCollection
     */
    select?: MuseumCollectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumCollection
     */
    omit?: MuseumCollectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MuseumCollectionInclude<ExtArgs> | null
    where?: MuseumCollectionWhereInput
  }

  /**
   * Artwork.tours
   */
  export type Artwork$toursArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourArtwork
     */
    select?: TourArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourArtwork
     */
    omit?: TourArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourArtworkInclude<ExtArgs> | null
    where?: TourArtworkWhereInput
    orderBy?: TourArtworkOrderByWithRelationInput | TourArtworkOrderByWithRelationInput[]
    cursor?: TourArtworkWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TourArtworkScalarFieldEnum | TourArtworkScalarFieldEnum[]
  }

  /**
   * Artwork.savedBy
   */
  export type Artwork$savedByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedArtwork
     */
    select?: SavedArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedArtwork
     */
    omit?: SavedArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedArtworkInclude<ExtArgs> | null
    where?: SavedArtworkWhereInput
    orderBy?: SavedArtworkOrderByWithRelationInput | SavedArtworkOrderByWithRelationInput[]
    cursor?: SavedArtworkWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SavedArtworkScalarFieldEnum | SavedArtworkScalarFieldEnum[]
  }

  /**
   * Artwork without action
   */
  export type ArtworkDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artwork
     */
    select?: ArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artwork
     */
    omit?: ArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtworkInclude<ExtArgs> | null
  }


  /**
   * Model MuseumRoom
   */

  export type AggregateMuseumRoom = {
    _count: MuseumRoomCountAggregateOutputType | null
    _avg: MuseumRoomAvgAggregateOutputType | null
    _sum: MuseumRoomSumAggregateOutputType | null
    _min: MuseumRoomMinAggregateOutputType | null
    _max: MuseumRoomMaxAggregateOutputType | null
  }

  export type MuseumRoomAvgAggregateOutputType = {
    floor: number | null
    mapX: number | null
    mapY: number | null
    mapWidth: number | null
    mapHeight: number | null
  }

  export type MuseumRoomSumAggregateOutputType = {
    floor: number | null
    mapX: number | null
    mapY: number | null
    mapWidth: number | null
    mapHeight: number | null
  }

  export type MuseumRoomMinAggregateOutputType = {
    id: string | null
    roomNumber: string | null
    title: string | null
    building: string | null
    floor: number | null
    description: string | null
    mapX: number | null
    mapY: number | null
    mapWidth: number | null
    mapHeight: number | null
  }

  export type MuseumRoomMaxAggregateOutputType = {
    id: string | null
    roomNumber: string | null
    title: string | null
    building: string | null
    floor: number | null
    description: string | null
    mapX: number | null
    mapY: number | null
    mapWidth: number | null
    mapHeight: number | null
  }

  export type MuseumRoomCountAggregateOutputType = {
    id: number
    roomNumber: number
    title: number
    building: number
    floor: number
    description: number
    mapX: number
    mapY: number
    mapWidth: number
    mapHeight: number
    _all: number
  }


  export type MuseumRoomAvgAggregateInputType = {
    floor?: true
    mapX?: true
    mapY?: true
    mapWidth?: true
    mapHeight?: true
  }

  export type MuseumRoomSumAggregateInputType = {
    floor?: true
    mapX?: true
    mapY?: true
    mapWidth?: true
    mapHeight?: true
  }

  export type MuseumRoomMinAggregateInputType = {
    id?: true
    roomNumber?: true
    title?: true
    building?: true
    floor?: true
    description?: true
    mapX?: true
    mapY?: true
    mapWidth?: true
    mapHeight?: true
  }

  export type MuseumRoomMaxAggregateInputType = {
    id?: true
    roomNumber?: true
    title?: true
    building?: true
    floor?: true
    description?: true
    mapX?: true
    mapY?: true
    mapWidth?: true
    mapHeight?: true
  }

  export type MuseumRoomCountAggregateInputType = {
    id?: true
    roomNumber?: true
    title?: true
    building?: true
    floor?: true
    description?: true
    mapX?: true
    mapY?: true
    mapWidth?: true
    mapHeight?: true
    _all?: true
  }

  export type MuseumRoomAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MuseumRoom to aggregate.
     */
    where?: MuseumRoomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MuseumRooms to fetch.
     */
    orderBy?: MuseumRoomOrderByWithRelationInput | MuseumRoomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MuseumRoomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MuseumRooms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MuseumRooms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MuseumRooms
    **/
    _count?: true | MuseumRoomCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MuseumRoomAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MuseumRoomSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MuseumRoomMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MuseumRoomMaxAggregateInputType
  }

  export type GetMuseumRoomAggregateType<T extends MuseumRoomAggregateArgs> = {
        [P in keyof T & keyof AggregateMuseumRoom]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMuseumRoom[P]>
      : GetScalarType<T[P], AggregateMuseumRoom[P]>
  }




  export type MuseumRoomGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MuseumRoomWhereInput
    orderBy?: MuseumRoomOrderByWithAggregationInput | MuseumRoomOrderByWithAggregationInput[]
    by: MuseumRoomScalarFieldEnum[] | MuseumRoomScalarFieldEnum
    having?: MuseumRoomScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MuseumRoomCountAggregateInputType | true
    _avg?: MuseumRoomAvgAggregateInputType
    _sum?: MuseumRoomSumAggregateInputType
    _min?: MuseumRoomMinAggregateInputType
    _max?: MuseumRoomMaxAggregateInputType
  }

  export type MuseumRoomGroupByOutputType = {
    id: string
    roomNumber: string
    title: string
    building: string
    floor: number
    description: string | null
    mapX: number
    mapY: number
    mapWidth: number
    mapHeight: number
    _count: MuseumRoomCountAggregateOutputType | null
    _avg: MuseumRoomAvgAggregateOutputType | null
    _sum: MuseumRoomSumAggregateOutputType | null
    _min: MuseumRoomMinAggregateOutputType | null
    _max: MuseumRoomMaxAggregateOutputType | null
  }

  type GetMuseumRoomGroupByPayload<T extends MuseumRoomGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MuseumRoomGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MuseumRoomGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MuseumRoomGroupByOutputType[P]>
            : GetScalarType<T[P], MuseumRoomGroupByOutputType[P]>
        }
      >
    >


  export type MuseumRoomSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    roomNumber?: boolean
    title?: boolean
    building?: boolean
    floor?: boolean
    description?: boolean
    mapX?: boolean
    mapY?: boolean
    mapWidth?: boolean
    mapHeight?: boolean
    artworks?: boolean | MuseumRoom$artworksArgs<ExtArgs>
    _count?: boolean | MuseumRoomCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["museumRoom"]>

  export type MuseumRoomSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    roomNumber?: boolean
    title?: boolean
    building?: boolean
    floor?: boolean
    description?: boolean
    mapX?: boolean
    mapY?: boolean
    mapWidth?: boolean
    mapHeight?: boolean
  }, ExtArgs["result"]["museumRoom"]>

  export type MuseumRoomSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    roomNumber?: boolean
    title?: boolean
    building?: boolean
    floor?: boolean
    description?: boolean
    mapX?: boolean
    mapY?: boolean
    mapWidth?: boolean
    mapHeight?: boolean
  }, ExtArgs["result"]["museumRoom"]>

  export type MuseumRoomSelectScalar = {
    id?: boolean
    roomNumber?: boolean
    title?: boolean
    building?: boolean
    floor?: boolean
    description?: boolean
    mapX?: boolean
    mapY?: boolean
    mapWidth?: boolean
    mapHeight?: boolean
  }

  export type MuseumRoomOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "roomNumber" | "title" | "building" | "floor" | "description" | "mapX" | "mapY" | "mapWidth" | "mapHeight", ExtArgs["result"]["museumRoom"]>
  export type MuseumRoomInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artworks?: boolean | MuseumRoom$artworksArgs<ExtArgs>
    _count?: boolean | MuseumRoomCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type MuseumRoomIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type MuseumRoomIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $MuseumRoomPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MuseumRoom"
    objects: {
      artworks: Prisma.$ArtworkPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      roomNumber: string
      title: string
      building: string
      floor: number
      description: string | null
      mapX: number
      mapY: number
      mapWidth: number
      mapHeight: number
    }, ExtArgs["result"]["museumRoom"]>
    composites: {}
  }

  type MuseumRoomGetPayload<S extends boolean | null | undefined | MuseumRoomDefaultArgs> = $Result.GetResult<Prisma.$MuseumRoomPayload, S>

  type MuseumRoomCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MuseumRoomFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MuseumRoomCountAggregateInputType | true
    }

  export interface MuseumRoomDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MuseumRoom'], meta: { name: 'MuseumRoom' } }
    /**
     * Find zero or one MuseumRoom that matches the filter.
     * @param {MuseumRoomFindUniqueArgs} args - Arguments to find a MuseumRoom
     * @example
     * // Get one MuseumRoom
     * const museumRoom = await prisma.museumRoom.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MuseumRoomFindUniqueArgs>(args: SelectSubset<T, MuseumRoomFindUniqueArgs<ExtArgs>>): Prisma__MuseumRoomClient<$Result.GetResult<Prisma.$MuseumRoomPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MuseumRoom that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MuseumRoomFindUniqueOrThrowArgs} args - Arguments to find a MuseumRoom
     * @example
     * // Get one MuseumRoom
     * const museumRoom = await prisma.museumRoom.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MuseumRoomFindUniqueOrThrowArgs>(args: SelectSubset<T, MuseumRoomFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MuseumRoomClient<$Result.GetResult<Prisma.$MuseumRoomPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MuseumRoom that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MuseumRoomFindFirstArgs} args - Arguments to find a MuseumRoom
     * @example
     * // Get one MuseumRoom
     * const museumRoom = await prisma.museumRoom.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MuseumRoomFindFirstArgs>(args?: SelectSubset<T, MuseumRoomFindFirstArgs<ExtArgs>>): Prisma__MuseumRoomClient<$Result.GetResult<Prisma.$MuseumRoomPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MuseumRoom that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MuseumRoomFindFirstOrThrowArgs} args - Arguments to find a MuseumRoom
     * @example
     * // Get one MuseumRoom
     * const museumRoom = await prisma.museumRoom.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MuseumRoomFindFirstOrThrowArgs>(args?: SelectSubset<T, MuseumRoomFindFirstOrThrowArgs<ExtArgs>>): Prisma__MuseumRoomClient<$Result.GetResult<Prisma.$MuseumRoomPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MuseumRooms that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MuseumRoomFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MuseumRooms
     * const museumRooms = await prisma.museumRoom.findMany()
     * 
     * // Get first 10 MuseumRooms
     * const museumRooms = await prisma.museumRoom.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const museumRoomWithIdOnly = await prisma.museumRoom.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MuseumRoomFindManyArgs>(args?: SelectSubset<T, MuseumRoomFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MuseumRoomPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MuseumRoom.
     * @param {MuseumRoomCreateArgs} args - Arguments to create a MuseumRoom.
     * @example
     * // Create one MuseumRoom
     * const MuseumRoom = await prisma.museumRoom.create({
     *   data: {
     *     // ... data to create a MuseumRoom
     *   }
     * })
     * 
     */
    create<T extends MuseumRoomCreateArgs>(args: SelectSubset<T, MuseumRoomCreateArgs<ExtArgs>>): Prisma__MuseumRoomClient<$Result.GetResult<Prisma.$MuseumRoomPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MuseumRooms.
     * @param {MuseumRoomCreateManyArgs} args - Arguments to create many MuseumRooms.
     * @example
     * // Create many MuseumRooms
     * const museumRoom = await prisma.museumRoom.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MuseumRoomCreateManyArgs>(args?: SelectSubset<T, MuseumRoomCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MuseumRooms and returns the data saved in the database.
     * @param {MuseumRoomCreateManyAndReturnArgs} args - Arguments to create many MuseumRooms.
     * @example
     * // Create many MuseumRooms
     * const museumRoom = await prisma.museumRoom.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MuseumRooms and only return the `id`
     * const museumRoomWithIdOnly = await prisma.museumRoom.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MuseumRoomCreateManyAndReturnArgs>(args?: SelectSubset<T, MuseumRoomCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MuseumRoomPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MuseumRoom.
     * @param {MuseumRoomDeleteArgs} args - Arguments to delete one MuseumRoom.
     * @example
     * // Delete one MuseumRoom
     * const MuseumRoom = await prisma.museumRoom.delete({
     *   where: {
     *     // ... filter to delete one MuseumRoom
     *   }
     * })
     * 
     */
    delete<T extends MuseumRoomDeleteArgs>(args: SelectSubset<T, MuseumRoomDeleteArgs<ExtArgs>>): Prisma__MuseumRoomClient<$Result.GetResult<Prisma.$MuseumRoomPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MuseumRoom.
     * @param {MuseumRoomUpdateArgs} args - Arguments to update one MuseumRoom.
     * @example
     * // Update one MuseumRoom
     * const museumRoom = await prisma.museumRoom.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MuseumRoomUpdateArgs>(args: SelectSubset<T, MuseumRoomUpdateArgs<ExtArgs>>): Prisma__MuseumRoomClient<$Result.GetResult<Prisma.$MuseumRoomPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MuseumRooms.
     * @param {MuseumRoomDeleteManyArgs} args - Arguments to filter MuseumRooms to delete.
     * @example
     * // Delete a few MuseumRooms
     * const { count } = await prisma.museumRoom.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MuseumRoomDeleteManyArgs>(args?: SelectSubset<T, MuseumRoomDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MuseumRooms.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MuseumRoomUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MuseumRooms
     * const museumRoom = await prisma.museumRoom.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MuseumRoomUpdateManyArgs>(args: SelectSubset<T, MuseumRoomUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MuseumRooms and returns the data updated in the database.
     * @param {MuseumRoomUpdateManyAndReturnArgs} args - Arguments to update many MuseumRooms.
     * @example
     * // Update many MuseumRooms
     * const museumRoom = await prisma.museumRoom.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MuseumRooms and only return the `id`
     * const museumRoomWithIdOnly = await prisma.museumRoom.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MuseumRoomUpdateManyAndReturnArgs>(args: SelectSubset<T, MuseumRoomUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MuseumRoomPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MuseumRoom.
     * @param {MuseumRoomUpsertArgs} args - Arguments to update or create a MuseumRoom.
     * @example
     * // Update or create a MuseumRoom
     * const museumRoom = await prisma.museumRoom.upsert({
     *   create: {
     *     // ... data to create a MuseumRoom
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MuseumRoom we want to update
     *   }
     * })
     */
    upsert<T extends MuseumRoomUpsertArgs>(args: SelectSubset<T, MuseumRoomUpsertArgs<ExtArgs>>): Prisma__MuseumRoomClient<$Result.GetResult<Prisma.$MuseumRoomPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MuseumRooms.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MuseumRoomCountArgs} args - Arguments to filter MuseumRooms to count.
     * @example
     * // Count the number of MuseumRooms
     * const count = await prisma.museumRoom.count({
     *   where: {
     *     // ... the filter for the MuseumRooms we want to count
     *   }
     * })
    **/
    count<T extends MuseumRoomCountArgs>(
      args?: Subset<T, MuseumRoomCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MuseumRoomCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MuseumRoom.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MuseumRoomAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MuseumRoomAggregateArgs>(args: Subset<T, MuseumRoomAggregateArgs>): Prisma.PrismaPromise<GetMuseumRoomAggregateType<T>>

    /**
     * Group by MuseumRoom.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MuseumRoomGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MuseumRoomGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MuseumRoomGroupByArgs['orderBy'] }
        : { orderBy?: MuseumRoomGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MuseumRoomGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMuseumRoomGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MuseumRoom model
   */
  readonly fields: MuseumRoomFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MuseumRoom.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MuseumRoomClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    artworks<T extends MuseumRoom$artworksArgs<ExtArgs> = {}>(args?: Subset<T, MuseumRoom$artworksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArtworkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the MuseumRoom model
   */
  interface MuseumRoomFieldRefs {
    readonly id: FieldRef<"MuseumRoom", 'String'>
    readonly roomNumber: FieldRef<"MuseumRoom", 'String'>
    readonly title: FieldRef<"MuseumRoom", 'String'>
    readonly building: FieldRef<"MuseumRoom", 'String'>
    readonly floor: FieldRef<"MuseumRoom", 'Int'>
    readonly description: FieldRef<"MuseumRoom", 'String'>
    readonly mapX: FieldRef<"MuseumRoom", 'Float'>
    readonly mapY: FieldRef<"MuseumRoom", 'Float'>
    readonly mapWidth: FieldRef<"MuseumRoom", 'Float'>
    readonly mapHeight: FieldRef<"MuseumRoom", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * MuseumRoom findUnique
   */
  export type MuseumRoomFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumRoom
     */
    select?: MuseumRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumRoom
     */
    omit?: MuseumRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MuseumRoomInclude<ExtArgs> | null
    /**
     * Filter, which MuseumRoom to fetch.
     */
    where: MuseumRoomWhereUniqueInput
  }

  /**
   * MuseumRoom findUniqueOrThrow
   */
  export type MuseumRoomFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumRoom
     */
    select?: MuseumRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumRoom
     */
    omit?: MuseumRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MuseumRoomInclude<ExtArgs> | null
    /**
     * Filter, which MuseumRoom to fetch.
     */
    where: MuseumRoomWhereUniqueInput
  }

  /**
   * MuseumRoom findFirst
   */
  export type MuseumRoomFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumRoom
     */
    select?: MuseumRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumRoom
     */
    omit?: MuseumRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MuseumRoomInclude<ExtArgs> | null
    /**
     * Filter, which MuseumRoom to fetch.
     */
    where?: MuseumRoomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MuseumRooms to fetch.
     */
    orderBy?: MuseumRoomOrderByWithRelationInput | MuseumRoomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MuseumRooms.
     */
    cursor?: MuseumRoomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MuseumRooms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MuseumRooms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MuseumRooms.
     */
    distinct?: MuseumRoomScalarFieldEnum | MuseumRoomScalarFieldEnum[]
  }

  /**
   * MuseumRoom findFirstOrThrow
   */
  export type MuseumRoomFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumRoom
     */
    select?: MuseumRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumRoom
     */
    omit?: MuseumRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MuseumRoomInclude<ExtArgs> | null
    /**
     * Filter, which MuseumRoom to fetch.
     */
    where?: MuseumRoomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MuseumRooms to fetch.
     */
    orderBy?: MuseumRoomOrderByWithRelationInput | MuseumRoomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MuseumRooms.
     */
    cursor?: MuseumRoomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MuseumRooms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MuseumRooms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MuseumRooms.
     */
    distinct?: MuseumRoomScalarFieldEnum | MuseumRoomScalarFieldEnum[]
  }

  /**
   * MuseumRoom findMany
   */
  export type MuseumRoomFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumRoom
     */
    select?: MuseumRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumRoom
     */
    omit?: MuseumRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MuseumRoomInclude<ExtArgs> | null
    /**
     * Filter, which MuseumRooms to fetch.
     */
    where?: MuseumRoomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MuseumRooms to fetch.
     */
    orderBy?: MuseumRoomOrderByWithRelationInput | MuseumRoomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MuseumRooms.
     */
    cursor?: MuseumRoomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MuseumRooms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MuseumRooms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MuseumRooms.
     */
    distinct?: MuseumRoomScalarFieldEnum | MuseumRoomScalarFieldEnum[]
  }

  /**
   * MuseumRoom create
   */
  export type MuseumRoomCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumRoom
     */
    select?: MuseumRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumRoom
     */
    omit?: MuseumRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MuseumRoomInclude<ExtArgs> | null
    /**
     * The data needed to create a MuseumRoom.
     */
    data: XOR<MuseumRoomCreateInput, MuseumRoomUncheckedCreateInput>
  }

  /**
   * MuseumRoom createMany
   */
  export type MuseumRoomCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MuseumRooms.
     */
    data: MuseumRoomCreateManyInput | MuseumRoomCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MuseumRoom createManyAndReturn
   */
  export type MuseumRoomCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumRoom
     */
    select?: MuseumRoomSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumRoom
     */
    omit?: MuseumRoomOmit<ExtArgs> | null
    /**
     * The data used to create many MuseumRooms.
     */
    data: MuseumRoomCreateManyInput | MuseumRoomCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MuseumRoom update
   */
  export type MuseumRoomUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumRoom
     */
    select?: MuseumRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumRoom
     */
    omit?: MuseumRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MuseumRoomInclude<ExtArgs> | null
    /**
     * The data needed to update a MuseumRoom.
     */
    data: XOR<MuseumRoomUpdateInput, MuseumRoomUncheckedUpdateInput>
    /**
     * Choose, which MuseumRoom to update.
     */
    where: MuseumRoomWhereUniqueInput
  }

  /**
   * MuseumRoom updateMany
   */
  export type MuseumRoomUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MuseumRooms.
     */
    data: XOR<MuseumRoomUpdateManyMutationInput, MuseumRoomUncheckedUpdateManyInput>
    /**
     * Filter which MuseumRooms to update
     */
    where?: MuseumRoomWhereInput
    /**
     * Limit how many MuseumRooms to update.
     */
    limit?: number
  }

  /**
   * MuseumRoom updateManyAndReturn
   */
  export type MuseumRoomUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumRoom
     */
    select?: MuseumRoomSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumRoom
     */
    omit?: MuseumRoomOmit<ExtArgs> | null
    /**
     * The data used to update MuseumRooms.
     */
    data: XOR<MuseumRoomUpdateManyMutationInput, MuseumRoomUncheckedUpdateManyInput>
    /**
     * Filter which MuseumRooms to update
     */
    where?: MuseumRoomWhereInput
    /**
     * Limit how many MuseumRooms to update.
     */
    limit?: number
  }

  /**
   * MuseumRoom upsert
   */
  export type MuseumRoomUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumRoom
     */
    select?: MuseumRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumRoom
     */
    omit?: MuseumRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MuseumRoomInclude<ExtArgs> | null
    /**
     * The filter to search for the MuseumRoom to update in case it exists.
     */
    where: MuseumRoomWhereUniqueInput
    /**
     * In case the MuseumRoom found by the `where` argument doesn't exist, create a new MuseumRoom with this data.
     */
    create: XOR<MuseumRoomCreateInput, MuseumRoomUncheckedCreateInput>
    /**
     * In case the MuseumRoom was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MuseumRoomUpdateInput, MuseumRoomUncheckedUpdateInput>
  }

  /**
   * MuseumRoom delete
   */
  export type MuseumRoomDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumRoom
     */
    select?: MuseumRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumRoom
     */
    omit?: MuseumRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MuseumRoomInclude<ExtArgs> | null
    /**
     * Filter which MuseumRoom to delete.
     */
    where: MuseumRoomWhereUniqueInput
  }

  /**
   * MuseumRoom deleteMany
   */
  export type MuseumRoomDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MuseumRooms to delete
     */
    where?: MuseumRoomWhereInput
    /**
     * Limit how many MuseumRooms to delete.
     */
    limit?: number
  }

  /**
   * MuseumRoom.artworks
   */
  export type MuseumRoom$artworksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artwork
     */
    select?: ArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artwork
     */
    omit?: ArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtworkInclude<ExtArgs> | null
    where?: ArtworkWhereInput
    orderBy?: ArtworkOrderByWithRelationInput | ArtworkOrderByWithRelationInput[]
    cursor?: ArtworkWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArtworkScalarFieldEnum | ArtworkScalarFieldEnum[]
  }

  /**
   * MuseumRoom without action
   */
  export type MuseumRoomDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumRoom
     */
    select?: MuseumRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumRoom
     */
    omit?: MuseumRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MuseumRoomInclude<ExtArgs> | null
  }


  /**
   * Model MuseumCollection
   */

  export type AggregateMuseumCollection = {
    _count: MuseumCollectionCountAggregateOutputType | null
    _min: MuseumCollectionMinAggregateOutputType | null
    _max: MuseumCollectionMaxAggregateOutputType | null
  }

  export type MuseumCollectionMinAggregateOutputType = {
    id: string | null
    title: string | null
    description: string | null
    coverImageUrl: string | null
  }

  export type MuseumCollectionMaxAggregateOutputType = {
    id: string | null
    title: string | null
    description: string | null
    coverImageUrl: string | null
  }

  export type MuseumCollectionCountAggregateOutputType = {
    id: number
    title: number
    description: number
    coverImageUrl: number
    _all: number
  }


  export type MuseumCollectionMinAggregateInputType = {
    id?: true
    title?: true
    description?: true
    coverImageUrl?: true
  }

  export type MuseumCollectionMaxAggregateInputType = {
    id?: true
    title?: true
    description?: true
    coverImageUrl?: true
  }

  export type MuseumCollectionCountAggregateInputType = {
    id?: true
    title?: true
    description?: true
    coverImageUrl?: true
    _all?: true
  }

  export type MuseumCollectionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MuseumCollection to aggregate.
     */
    where?: MuseumCollectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MuseumCollections to fetch.
     */
    orderBy?: MuseumCollectionOrderByWithRelationInput | MuseumCollectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MuseumCollectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MuseumCollections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MuseumCollections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MuseumCollections
    **/
    _count?: true | MuseumCollectionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MuseumCollectionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MuseumCollectionMaxAggregateInputType
  }

  export type GetMuseumCollectionAggregateType<T extends MuseumCollectionAggregateArgs> = {
        [P in keyof T & keyof AggregateMuseumCollection]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMuseumCollection[P]>
      : GetScalarType<T[P], AggregateMuseumCollection[P]>
  }




  export type MuseumCollectionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MuseumCollectionWhereInput
    orderBy?: MuseumCollectionOrderByWithAggregationInput | MuseumCollectionOrderByWithAggregationInput[]
    by: MuseumCollectionScalarFieldEnum[] | MuseumCollectionScalarFieldEnum
    having?: MuseumCollectionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MuseumCollectionCountAggregateInputType | true
    _min?: MuseumCollectionMinAggregateInputType
    _max?: MuseumCollectionMaxAggregateInputType
  }

  export type MuseumCollectionGroupByOutputType = {
    id: string
    title: string
    description: string | null
    coverImageUrl: string | null
    _count: MuseumCollectionCountAggregateOutputType | null
    _min: MuseumCollectionMinAggregateOutputType | null
    _max: MuseumCollectionMaxAggregateOutputType | null
  }

  type GetMuseumCollectionGroupByPayload<T extends MuseumCollectionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MuseumCollectionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MuseumCollectionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MuseumCollectionGroupByOutputType[P]>
            : GetScalarType<T[P], MuseumCollectionGroupByOutputType[P]>
        }
      >
    >


  export type MuseumCollectionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    coverImageUrl?: boolean
    artworks?: boolean | MuseumCollection$artworksArgs<ExtArgs>
    _count?: boolean | MuseumCollectionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["museumCollection"]>

  export type MuseumCollectionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    coverImageUrl?: boolean
  }, ExtArgs["result"]["museumCollection"]>

  export type MuseumCollectionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    coverImageUrl?: boolean
  }, ExtArgs["result"]["museumCollection"]>

  export type MuseumCollectionSelectScalar = {
    id?: boolean
    title?: boolean
    description?: boolean
    coverImageUrl?: boolean
  }

  export type MuseumCollectionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "title" | "description" | "coverImageUrl", ExtArgs["result"]["museumCollection"]>
  export type MuseumCollectionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artworks?: boolean | MuseumCollection$artworksArgs<ExtArgs>
    _count?: boolean | MuseumCollectionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type MuseumCollectionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type MuseumCollectionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $MuseumCollectionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MuseumCollection"
    objects: {
      artworks: Prisma.$ArtworkPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      title: string
      description: string | null
      coverImageUrl: string | null
    }, ExtArgs["result"]["museumCollection"]>
    composites: {}
  }

  type MuseumCollectionGetPayload<S extends boolean | null | undefined | MuseumCollectionDefaultArgs> = $Result.GetResult<Prisma.$MuseumCollectionPayload, S>

  type MuseumCollectionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MuseumCollectionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MuseumCollectionCountAggregateInputType | true
    }

  export interface MuseumCollectionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MuseumCollection'], meta: { name: 'MuseumCollection' } }
    /**
     * Find zero or one MuseumCollection that matches the filter.
     * @param {MuseumCollectionFindUniqueArgs} args - Arguments to find a MuseumCollection
     * @example
     * // Get one MuseumCollection
     * const museumCollection = await prisma.museumCollection.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MuseumCollectionFindUniqueArgs>(args: SelectSubset<T, MuseumCollectionFindUniqueArgs<ExtArgs>>): Prisma__MuseumCollectionClient<$Result.GetResult<Prisma.$MuseumCollectionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MuseumCollection that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MuseumCollectionFindUniqueOrThrowArgs} args - Arguments to find a MuseumCollection
     * @example
     * // Get one MuseumCollection
     * const museumCollection = await prisma.museumCollection.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MuseumCollectionFindUniqueOrThrowArgs>(args: SelectSubset<T, MuseumCollectionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MuseumCollectionClient<$Result.GetResult<Prisma.$MuseumCollectionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MuseumCollection that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MuseumCollectionFindFirstArgs} args - Arguments to find a MuseumCollection
     * @example
     * // Get one MuseumCollection
     * const museumCollection = await prisma.museumCollection.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MuseumCollectionFindFirstArgs>(args?: SelectSubset<T, MuseumCollectionFindFirstArgs<ExtArgs>>): Prisma__MuseumCollectionClient<$Result.GetResult<Prisma.$MuseumCollectionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MuseumCollection that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MuseumCollectionFindFirstOrThrowArgs} args - Arguments to find a MuseumCollection
     * @example
     * // Get one MuseumCollection
     * const museumCollection = await prisma.museumCollection.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MuseumCollectionFindFirstOrThrowArgs>(args?: SelectSubset<T, MuseumCollectionFindFirstOrThrowArgs<ExtArgs>>): Prisma__MuseumCollectionClient<$Result.GetResult<Prisma.$MuseumCollectionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MuseumCollections that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MuseumCollectionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MuseumCollections
     * const museumCollections = await prisma.museumCollection.findMany()
     * 
     * // Get first 10 MuseumCollections
     * const museumCollections = await prisma.museumCollection.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const museumCollectionWithIdOnly = await prisma.museumCollection.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MuseumCollectionFindManyArgs>(args?: SelectSubset<T, MuseumCollectionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MuseumCollectionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MuseumCollection.
     * @param {MuseumCollectionCreateArgs} args - Arguments to create a MuseumCollection.
     * @example
     * // Create one MuseumCollection
     * const MuseumCollection = await prisma.museumCollection.create({
     *   data: {
     *     // ... data to create a MuseumCollection
     *   }
     * })
     * 
     */
    create<T extends MuseumCollectionCreateArgs>(args: SelectSubset<T, MuseumCollectionCreateArgs<ExtArgs>>): Prisma__MuseumCollectionClient<$Result.GetResult<Prisma.$MuseumCollectionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MuseumCollections.
     * @param {MuseumCollectionCreateManyArgs} args - Arguments to create many MuseumCollections.
     * @example
     * // Create many MuseumCollections
     * const museumCollection = await prisma.museumCollection.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MuseumCollectionCreateManyArgs>(args?: SelectSubset<T, MuseumCollectionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MuseumCollections and returns the data saved in the database.
     * @param {MuseumCollectionCreateManyAndReturnArgs} args - Arguments to create many MuseumCollections.
     * @example
     * // Create many MuseumCollections
     * const museumCollection = await prisma.museumCollection.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MuseumCollections and only return the `id`
     * const museumCollectionWithIdOnly = await prisma.museumCollection.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MuseumCollectionCreateManyAndReturnArgs>(args?: SelectSubset<T, MuseumCollectionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MuseumCollectionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MuseumCollection.
     * @param {MuseumCollectionDeleteArgs} args - Arguments to delete one MuseumCollection.
     * @example
     * // Delete one MuseumCollection
     * const MuseumCollection = await prisma.museumCollection.delete({
     *   where: {
     *     // ... filter to delete one MuseumCollection
     *   }
     * })
     * 
     */
    delete<T extends MuseumCollectionDeleteArgs>(args: SelectSubset<T, MuseumCollectionDeleteArgs<ExtArgs>>): Prisma__MuseumCollectionClient<$Result.GetResult<Prisma.$MuseumCollectionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MuseumCollection.
     * @param {MuseumCollectionUpdateArgs} args - Arguments to update one MuseumCollection.
     * @example
     * // Update one MuseumCollection
     * const museumCollection = await prisma.museumCollection.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MuseumCollectionUpdateArgs>(args: SelectSubset<T, MuseumCollectionUpdateArgs<ExtArgs>>): Prisma__MuseumCollectionClient<$Result.GetResult<Prisma.$MuseumCollectionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MuseumCollections.
     * @param {MuseumCollectionDeleteManyArgs} args - Arguments to filter MuseumCollections to delete.
     * @example
     * // Delete a few MuseumCollections
     * const { count } = await prisma.museumCollection.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MuseumCollectionDeleteManyArgs>(args?: SelectSubset<T, MuseumCollectionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MuseumCollections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MuseumCollectionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MuseumCollections
     * const museumCollection = await prisma.museumCollection.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MuseumCollectionUpdateManyArgs>(args: SelectSubset<T, MuseumCollectionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MuseumCollections and returns the data updated in the database.
     * @param {MuseumCollectionUpdateManyAndReturnArgs} args - Arguments to update many MuseumCollections.
     * @example
     * // Update many MuseumCollections
     * const museumCollection = await prisma.museumCollection.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MuseumCollections and only return the `id`
     * const museumCollectionWithIdOnly = await prisma.museumCollection.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MuseumCollectionUpdateManyAndReturnArgs>(args: SelectSubset<T, MuseumCollectionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MuseumCollectionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MuseumCollection.
     * @param {MuseumCollectionUpsertArgs} args - Arguments to update or create a MuseumCollection.
     * @example
     * // Update or create a MuseumCollection
     * const museumCollection = await prisma.museumCollection.upsert({
     *   create: {
     *     // ... data to create a MuseumCollection
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MuseumCollection we want to update
     *   }
     * })
     */
    upsert<T extends MuseumCollectionUpsertArgs>(args: SelectSubset<T, MuseumCollectionUpsertArgs<ExtArgs>>): Prisma__MuseumCollectionClient<$Result.GetResult<Prisma.$MuseumCollectionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MuseumCollections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MuseumCollectionCountArgs} args - Arguments to filter MuseumCollections to count.
     * @example
     * // Count the number of MuseumCollections
     * const count = await prisma.museumCollection.count({
     *   where: {
     *     // ... the filter for the MuseumCollections we want to count
     *   }
     * })
    **/
    count<T extends MuseumCollectionCountArgs>(
      args?: Subset<T, MuseumCollectionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MuseumCollectionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MuseumCollection.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MuseumCollectionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MuseumCollectionAggregateArgs>(args: Subset<T, MuseumCollectionAggregateArgs>): Prisma.PrismaPromise<GetMuseumCollectionAggregateType<T>>

    /**
     * Group by MuseumCollection.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MuseumCollectionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MuseumCollectionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MuseumCollectionGroupByArgs['orderBy'] }
        : { orderBy?: MuseumCollectionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MuseumCollectionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMuseumCollectionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MuseumCollection model
   */
  readonly fields: MuseumCollectionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MuseumCollection.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MuseumCollectionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    artworks<T extends MuseumCollection$artworksArgs<ExtArgs> = {}>(args?: Subset<T, MuseumCollection$artworksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArtworkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the MuseumCollection model
   */
  interface MuseumCollectionFieldRefs {
    readonly id: FieldRef<"MuseumCollection", 'String'>
    readonly title: FieldRef<"MuseumCollection", 'String'>
    readonly description: FieldRef<"MuseumCollection", 'String'>
    readonly coverImageUrl: FieldRef<"MuseumCollection", 'String'>
  }
    

  // Custom InputTypes
  /**
   * MuseumCollection findUnique
   */
  export type MuseumCollectionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumCollection
     */
    select?: MuseumCollectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumCollection
     */
    omit?: MuseumCollectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MuseumCollectionInclude<ExtArgs> | null
    /**
     * Filter, which MuseumCollection to fetch.
     */
    where: MuseumCollectionWhereUniqueInput
  }

  /**
   * MuseumCollection findUniqueOrThrow
   */
  export type MuseumCollectionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumCollection
     */
    select?: MuseumCollectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumCollection
     */
    omit?: MuseumCollectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MuseumCollectionInclude<ExtArgs> | null
    /**
     * Filter, which MuseumCollection to fetch.
     */
    where: MuseumCollectionWhereUniqueInput
  }

  /**
   * MuseumCollection findFirst
   */
  export type MuseumCollectionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumCollection
     */
    select?: MuseumCollectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumCollection
     */
    omit?: MuseumCollectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MuseumCollectionInclude<ExtArgs> | null
    /**
     * Filter, which MuseumCollection to fetch.
     */
    where?: MuseumCollectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MuseumCollections to fetch.
     */
    orderBy?: MuseumCollectionOrderByWithRelationInput | MuseumCollectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MuseumCollections.
     */
    cursor?: MuseumCollectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MuseumCollections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MuseumCollections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MuseumCollections.
     */
    distinct?: MuseumCollectionScalarFieldEnum | MuseumCollectionScalarFieldEnum[]
  }

  /**
   * MuseumCollection findFirstOrThrow
   */
  export type MuseumCollectionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumCollection
     */
    select?: MuseumCollectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumCollection
     */
    omit?: MuseumCollectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MuseumCollectionInclude<ExtArgs> | null
    /**
     * Filter, which MuseumCollection to fetch.
     */
    where?: MuseumCollectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MuseumCollections to fetch.
     */
    orderBy?: MuseumCollectionOrderByWithRelationInput | MuseumCollectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MuseumCollections.
     */
    cursor?: MuseumCollectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MuseumCollections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MuseumCollections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MuseumCollections.
     */
    distinct?: MuseumCollectionScalarFieldEnum | MuseumCollectionScalarFieldEnum[]
  }

  /**
   * MuseumCollection findMany
   */
  export type MuseumCollectionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumCollection
     */
    select?: MuseumCollectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumCollection
     */
    omit?: MuseumCollectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MuseumCollectionInclude<ExtArgs> | null
    /**
     * Filter, which MuseumCollections to fetch.
     */
    where?: MuseumCollectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MuseumCollections to fetch.
     */
    orderBy?: MuseumCollectionOrderByWithRelationInput | MuseumCollectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MuseumCollections.
     */
    cursor?: MuseumCollectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MuseumCollections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MuseumCollections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MuseumCollections.
     */
    distinct?: MuseumCollectionScalarFieldEnum | MuseumCollectionScalarFieldEnum[]
  }

  /**
   * MuseumCollection create
   */
  export type MuseumCollectionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumCollection
     */
    select?: MuseumCollectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumCollection
     */
    omit?: MuseumCollectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MuseumCollectionInclude<ExtArgs> | null
    /**
     * The data needed to create a MuseumCollection.
     */
    data: XOR<MuseumCollectionCreateInput, MuseumCollectionUncheckedCreateInput>
  }

  /**
   * MuseumCollection createMany
   */
  export type MuseumCollectionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MuseumCollections.
     */
    data: MuseumCollectionCreateManyInput | MuseumCollectionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MuseumCollection createManyAndReturn
   */
  export type MuseumCollectionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumCollection
     */
    select?: MuseumCollectionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumCollection
     */
    omit?: MuseumCollectionOmit<ExtArgs> | null
    /**
     * The data used to create many MuseumCollections.
     */
    data: MuseumCollectionCreateManyInput | MuseumCollectionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MuseumCollection update
   */
  export type MuseumCollectionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumCollection
     */
    select?: MuseumCollectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumCollection
     */
    omit?: MuseumCollectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MuseumCollectionInclude<ExtArgs> | null
    /**
     * The data needed to update a MuseumCollection.
     */
    data: XOR<MuseumCollectionUpdateInput, MuseumCollectionUncheckedUpdateInput>
    /**
     * Choose, which MuseumCollection to update.
     */
    where: MuseumCollectionWhereUniqueInput
  }

  /**
   * MuseumCollection updateMany
   */
  export type MuseumCollectionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MuseumCollections.
     */
    data: XOR<MuseumCollectionUpdateManyMutationInput, MuseumCollectionUncheckedUpdateManyInput>
    /**
     * Filter which MuseumCollections to update
     */
    where?: MuseumCollectionWhereInput
    /**
     * Limit how many MuseumCollections to update.
     */
    limit?: number
  }

  /**
   * MuseumCollection updateManyAndReturn
   */
  export type MuseumCollectionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumCollection
     */
    select?: MuseumCollectionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumCollection
     */
    omit?: MuseumCollectionOmit<ExtArgs> | null
    /**
     * The data used to update MuseumCollections.
     */
    data: XOR<MuseumCollectionUpdateManyMutationInput, MuseumCollectionUncheckedUpdateManyInput>
    /**
     * Filter which MuseumCollections to update
     */
    where?: MuseumCollectionWhereInput
    /**
     * Limit how many MuseumCollections to update.
     */
    limit?: number
  }

  /**
   * MuseumCollection upsert
   */
  export type MuseumCollectionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumCollection
     */
    select?: MuseumCollectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumCollection
     */
    omit?: MuseumCollectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MuseumCollectionInclude<ExtArgs> | null
    /**
     * The filter to search for the MuseumCollection to update in case it exists.
     */
    where: MuseumCollectionWhereUniqueInput
    /**
     * In case the MuseumCollection found by the `where` argument doesn't exist, create a new MuseumCollection with this data.
     */
    create: XOR<MuseumCollectionCreateInput, MuseumCollectionUncheckedCreateInput>
    /**
     * In case the MuseumCollection was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MuseumCollectionUpdateInput, MuseumCollectionUncheckedUpdateInput>
  }

  /**
   * MuseumCollection delete
   */
  export type MuseumCollectionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumCollection
     */
    select?: MuseumCollectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumCollection
     */
    omit?: MuseumCollectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MuseumCollectionInclude<ExtArgs> | null
    /**
     * Filter which MuseumCollection to delete.
     */
    where: MuseumCollectionWhereUniqueInput
  }

  /**
   * MuseumCollection deleteMany
   */
  export type MuseumCollectionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MuseumCollections to delete
     */
    where?: MuseumCollectionWhereInput
    /**
     * Limit how many MuseumCollections to delete.
     */
    limit?: number
  }

  /**
   * MuseumCollection.artworks
   */
  export type MuseumCollection$artworksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artwork
     */
    select?: ArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Artwork
     */
    omit?: ArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtworkInclude<ExtArgs> | null
    where?: ArtworkWhereInput
    orderBy?: ArtworkOrderByWithRelationInput | ArtworkOrderByWithRelationInput[]
    cursor?: ArtworkWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArtworkScalarFieldEnum | ArtworkScalarFieldEnum[]
  }

  /**
   * MuseumCollection without action
   */
  export type MuseumCollectionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MuseumCollection
     */
    select?: MuseumCollectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MuseumCollection
     */
    omit?: MuseumCollectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MuseumCollectionInclude<ExtArgs> | null
  }


  /**
   * Model Tour
   */

  export type AggregateTour = {
    _count: TourCountAggregateOutputType | null
    _avg: TourAvgAggregateOutputType | null
    _sum: TourSumAggregateOutputType | null
    _min: TourMinAggregateOutputType | null
    _max: TourMaxAggregateOutputType | null
  }

  export type TourAvgAggregateOutputType = {
    durationMinutes: number | null
  }

  export type TourSumAggregateOutputType = {
    durationMinutes: number | null
  }

  export type TourMinAggregateOutputType = {
    id: string | null
    title: string | null
    description: string | null
    coverImageUrl: string | null
    durationMinutes: number | null
    difficulty: string | null
  }

  export type TourMaxAggregateOutputType = {
    id: string | null
    title: string | null
    description: string | null
    coverImageUrl: string | null
    durationMinutes: number | null
    difficulty: string | null
  }

  export type TourCountAggregateOutputType = {
    id: number
    title: number
    description: number
    coverImageUrl: number
    durationMinutes: number
    difficulty: number
    _all: number
  }


  export type TourAvgAggregateInputType = {
    durationMinutes?: true
  }

  export type TourSumAggregateInputType = {
    durationMinutes?: true
  }

  export type TourMinAggregateInputType = {
    id?: true
    title?: true
    description?: true
    coverImageUrl?: true
    durationMinutes?: true
    difficulty?: true
  }

  export type TourMaxAggregateInputType = {
    id?: true
    title?: true
    description?: true
    coverImageUrl?: true
    durationMinutes?: true
    difficulty?: true
  }

  export type TourCountAggregateInputType = {
    id?: true
    title?: true
    description?: true
    coverImageUrl?: true
    durationMinutes?: true
    difficulty?: true
    _all?: true
  }

  export type TourAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Tour to aggregate.
     */
    where?: TourWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tours to fetch.
     */
    orderBy?: TourOrderByWithRelationInput | TourOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TourWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tours from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tours.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Tours
    **/
    _count?: true | TourCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TourAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TourSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TourMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TourMaxAggregateInputType
  }

  export type GetTourAggregateType<T extends TourAggregateArgs> = {
        [P in keyof T & keyof AggregateTour]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTour[P]>
      : GetScalarType<T[P], AggregateTour[P]>
  }




  export type TourGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TourWhereInput
    orderBy?: TourOrderByWithAggregationInput | TourOrderByWithAggregationInput[]
    by: TourScalarFieldEnum[] | TourScalarFieldEnum
    having?: TourScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TourCountAggregateInputType | true
    _avg?: TourAvgAggregateInputType
    _sum?: TourSumAggregateInputType
    _min?: TourMinAggregateInputType
    _max?: TourMaxAggregateInputType
  }

  export type TourGroupByOutputType = {
    id: string
    title: string
    description: string | null
    coverImageUrl: string | null
    durationMinutes: number | null
    difficulty: string | null
    _count: TourCountAggregateOutputType | null
    _avg: TourAvgAggregateOutputType | null
    _sum: TourSumAggregateOutputType | null
    _min: TourMinAggregateOutputType | null
    _max: TourMaxAggregateOutputType | null
  }

  type GetTourGroupByPayload<T extends TourGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TourGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TourGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TourGroupByOutputType[P]>
            : GetScalarType<T[P], TourGroupByOutputType[P]>
        }
      >
    >


  export type TourSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    coverImageUrl?: boolean
    durationMinutes?: boolean
    difficulty?: boolean
    artworks?: boolean | Tour$artworksArgs<ExtArgs>
    savedBy?: boolean | Tour$savedByArgs<ExtArgs>
    _count?: boolean | TourCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tour"]>

  export type TourSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    coverImageUrl?: boolean
    durationMinutes?: boolean
    difficulty?: boolean
  }, ExtArgs["result"]["tour"]>

  export type TourSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    coverImageUrl?: boolean
    durationMinutes?: boolean
    difficulty?: boolean
  }, ExtArgs["result"]["tour"]>

  export type TourSelectScalar = {
    id?: boolean
    title?: boolean
    description?: boolean
    coverImageUrl?: boolean
    durationMinutes?: boolean
    difficulty?: boolean
  }

  export type TourOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "title" | "description" | "coverImageUrl" | "durationMinutes" | "difficulty", ExtArgs["result"]["tour"]>
  export type TourInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artworks?: boolean | Tour$artworksArgs<ExtArgs>
    savedBy?: boolean | Tour$savedByArgs<ExtArgs>
    _count?: boolean | TourCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TourIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type TourIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $TourPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Tour"
    objects: {
      artworks: Prisma.$TourArtworkPayload<ExtArgs>[]
      savedBy: Prisma.$SavedTourPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      title: string
      description: string | null
      coverImageUrl: string | null
      durationMinutes: number | null
      difficulty: string | null
    }, ExtArgs["result"]["tour"]>
    composites: {}
  }

  type TourGetPayload<S extends boolean | null | undefined | TourDefaultArgs> = $Result.GetResult<Prisma.$TourPayload, S>

  type TourCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TourFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TourCountAggregateInputType | true
    }

  export interface TourDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Tour'], meta: { name: 'Tour' } }
    /**
     * Find zero or one Tour that matches the filter.
     * @param {TourFindUniqueArgs} args - Arguments to find a Tour
     * @example
     * // Get one Tour
     * const tour = await prisma.tour.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TourFindUniqueArgs>(args: SelectSubset<T, TourFindUniqueArgs<ExtArgs>>): Prisma__TourClient<$Result.GetResult<Prisma.$TourPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Tour that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TourFindUniqueOrThrowArgs} args - Arguments to find a Tour
     * @example
     * // Get one Tour
     * const tour = await prisma.tour.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TourFindUniqueOrThrowArgs>(args: SelectSubset<T, TourFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TourClient<$Result.GetResult<Prisma.$TourPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Tour that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TourFindFirstArgs} args - Arguments to find a Tour
     * @example
     * // Get one Tour
     * const tour = await prisma.tour.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TourFindFirstArgs>(args?: SelectSubset<T, TourFindFirstArgs<ExtArgs>>): Prisma__TourClient<$Result.GetResult<Prisma.$TourPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Tour that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TourFindFirstOrThrowArgs} args - Arguments to find a Tour
     * @example
     * // Get one Tour
     * const tour = await prisma.tour.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TourFindFirstOrThrowArgs>(args?: SelectSubset<T, TourFindFirstOrThrowArgs<ExtArgs>>): Prisma__TourClient<$Result.GetResult<Prisma.$TourPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Tours that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TourFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Tours
     * const tours = await prisma.tour.findMany()
     * 
     * // Get first 10 Tours
     * const tours = await prisma.tour.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const tourWithIdOnly = await prisma.tour.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TourFindManyArgs>(args?: SelectSubset<T, TourFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TourPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Tour.
     * @param {TourCreateArgs} args - Arguments to create a Tour.
     * @example
     * // Create one Tour
     * const Tour = await prisma.tour.create({
     *   data: {
     *     // ... data to create a Tour
     *   }
     * })
     * 
     */
    create<T extends TourCreateArgs>(args: SelectSubset<T, TourCreateArgs<ExtArgs>>): Prisma__TourClient<$Result.GetResult<Prisma.$TourPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Tours.
     * @param {TourCreateManyArgs} args - Arguments to create many Tours.
     * @example
     * // Create many Tours
     * const tour = await prisma.tour.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TourCreateManyArgs>(args?: SelectSubset<T, TourCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Tours and returns the data saved in the database.
     * @param {TourCreateManyAndReturnArgs} args - Arguments to create many Tours.
     * @example
     * // Create many Tours
     * const tour = await prisma.tour.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Tours and only return the `id`
     * const tourWithIdOnly = await prisma.tour.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TourCreateManyAndReturnArgs>(args?: SelectSubset<T, TourCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TourPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Tour.
     * @param {TourDeleteArgs} args - Arguments to delete one Tour.
     * @example
     * // Delete one Tour
     * const Tour = await prisma.tour.delete({
     *   where: {
     *     // ... filter to delete one Tour
     *   }
     * })
     * 
     */
    delete<T extends TourDeleteArgs>(args: SelectSubset<T, TourDeleteArgs<ExtArgs>>): Prisma__TourClient<$Result.GetResult<Prisma.$TourPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Tour.
     * @param {TourUpdateArgs} args - Arguments to update one Tour.
     * @example
     * // Update one Tour
     * const tour = await prisma.tour.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TourUpdateArgs>(args: SelectSubset<T, TourUpdateArgs<ExtArgs>>): Prisma__TourClient<$Result.GetResult<Prisma.$TourPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Tours.
     * @param {TourDeleteManyArgs} args - Arguments to filter Tours to delete.
     * @example
     * // Delete a few Tours
     * const { count } = await prisma.tour.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TourDeleteManyArgs>(args?: SelectSubset<T, TourDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tours.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TourUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Tours
     * const tour = await prisma.tour.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TourUpdateManyArgs>(args: SelectSubset<T, TourUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tours and returns the data updated in the database.
     * @param {TourUpdateManyAndReturnArgs} args - Arguments to update many Tours.
     * @example
     * // Update many Tours
     * const tour = await prisma.tour.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Tours and only return the `id`
     * const tourWithIdOnly = await prisma.tour.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TourUpdateManyAndReturnArgs>(args: SelectSubset<T, TourUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TourPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Tour.
     * @param {TourUpsertArgs} args - Arguments to update or create a Tour.
     * @example
     * // Update or create a Tour
     * const tour = await prisma.tour.upsert({
     *   create: {
     *     // ... data to create a Tour
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Tour we want to update
     *   }
     * })
     */
    upsert<T extends TourUpsertArgs>(args: SelectSubset<T, TourUpsertArgs<ExtArgs>>): Prisma__TourClient<$Result.GetResult<Prisma.$TourPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Tours.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TourCountArgs} args - Arguments to filter Tours to count.
     * @example
     * // Count the number of Tours
     * const count = await prisma.tour.count({
     *   where: {
     *     // ... the filter for the Tours we want to count
     *   }
     * })
    **/
    count<T extends TourCountArgs>(
      args?: Subset<T, TourCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TourCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Tour.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TourAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TourAggregateArgs>(args: Subset<T, TourAggregateArgs>): Prisma.PrismaPromise<GetTourAggregateType<T>>

    /**
     * Group by Tour.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TourGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TourGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TourGroupByArgs['orderBy'] }
        : { orderBy?: TourGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TourGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTourGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Tour model
   */
  readonly fields: TourFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Tour.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TourClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    artworks<T extends Tour$artworksArgs<ExtArgs> = {}>(args?: Subset<T, Tour$artworksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TourArtworkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    savedBy<T extends Tour$savedByArgs<ExtArgs> = {}>(args?: Subset<T, Tour$savedByArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SavedTourPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Tour model
   */
  interface TourFieldRefs {
    readonly id: FieldRef<"Tour", 'String'>
    readonly title: FieldRef<"Tour", 'String'>
    readonly description: FieldRef<"Tour", 'String'>
    readonly coverImageUrl: FieldRef<"Tour", 'String'>
    readonly durationMinutes: FieldRef<"Tour", 'Int'>
    readonly difficulty: FieldRef<"Tour", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Tour findUnique
   */
  export type TourFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tour
     */
    select?: TourSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tour
     */
    omit?: TourOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourInclude<ExtArgs> | null
    /**
     * Filter, which Tour to fetch.
     */
    where: TourWhereUniqueInput
  }

  /**
   * Tour findUniqueOrThrow
   */
  export type TourFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tour
     */
    select?: TourSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tour
     */
    omit?: TourOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourInclude<ExtArgs> | null
    /**
     * Filter, which Tour to fetch.
     */
    where: TourWhereUniqueInput
  }

  /**
   * Tour findFirst
   */
  export type TourFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tour
     */
    select?: TourSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tour
     */
    omit?: TourOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourInclude<ExtArgs> | null
    /**
     * Filter, which Tour to fetch.
     */
    where?: TourWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tours to fetch.
     */
    orderBy?: TourOrderByWithRelationInput | TourOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Tours.
     */
    cursor?: TourWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tours from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tours.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tours.
     */
    distinct?: TourScalarFieldEnum | TourScalarFieldEnum[]
  }

  /**
   * Tour findFirstOrThrow
   */
  export type TourFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tour
     */
    select?: TourSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tour
     */
    omit?: TourOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourInclude<ExtArgs> | null
    /**
     * Filter, which Tour to fetch.
     */
    where?: TourWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tours to fetch.
     */
    orderBy?: TourOrderByWithRelationInput | TourOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Tours.
     */
    cursor?: TourWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tours from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tours.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tours.
     */
    distinct?: TourScalarFieldEnum | TourScalarFieldEnum[]
  }

  /**
   * Tour findMany
   */
  export type TourFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tour
     */
    select?: TourSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tour
     */
    omit?: TourOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourInclude<ExtArgs> | null
    /**
     * Filter, which Tours to fetch.
     */
    where?: TourWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tours to fetch.
     */
    orderBy?: TourOrderByWithRelationInput | TourOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Tours.
     */
    cursor?: TourWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tours from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tours.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tours.
     */
    distinct?: TourScalarFieldEnum | TourScalarFieldEnum[]
  }

  /**
   * Tour create
   */
  export type TourCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tour
     */
    select?: TourSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tour
     */
    omit?: TourOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourInclude<ExtArgs> | null
    /**
     * The data needed to create a Tour.
     */
    data: XOR<TourCreateInput, TourUncheckedCreateInput>
  }

  /**
   * Tour createMany
   */
  export type TourCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Tours.
     */
    data: TourCreateManyInput | TourCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Tour createManyAndReturn
   */
  export type TourCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tour
     */
    select?: TourSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Tour
     */
    omit?: TourOmit<ExtArgs> | null
    /**
     * The data used to create many Tours.
     */
    data: TourCreateManyInput | TourCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Tour update
   */
  export type TourUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tour
     */
    select?: TourSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tour
     */
    omit?: TourOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourInclude<ExtArgs> | null
    /**
     * The data needed to update a Tour.
     */
    data: XOR<TourUpdateInput, TourUncheckedUpdateInput>
    /**
     * Choose, which Tour to update.
     */
    where: TourWhereUniqueInput
  }

  /**
   * Tour updateMany
   */
  export type TourUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Tours.
     */
    data: XOR<TourUpdateManyMutationInput, TourUncheckedUpdateManyInput>
    /**
     * Filter which Tours to update
     */
    where?: TourWhereInput
    /**
     * Limit how many Tours to update.
     */
    limit?: number
  }

  /**
   * Tour updateManyAndReturn
   */
  export type TourUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tour
     */
    select?: TourSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Tour
     */
    omit?: TourOmit<ExtArgs> | null
    /**
     * The data used to update Tours.
     */
    data: XOR<TourUpdateManyMutationInput, TourUncheckedUpdateManyInput>
    /**
     * Filter which Tours to update
     */
    where?: TourWhereInput
    /**
     * Limit how many Tours to update.
     */
    limit?: number
  }

  /**
   * Tour upsert
   */
  export type TourUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tour
     */
    select?: TourSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tour
     */
    omit?: TourOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourInclude<ExtArgs> | null
    /**
     * The filter to search for the Tour to update in case it exists.
     */
    where: TourWhereUniqueInput
    /**
     * In case the Tour found by the `where` argument doesn't exist, create a new Tour with this data.
     */
    create: XOR<TourCreateInput, TourUncheckedCreateInput>
    /**
     * In case the Tour was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TourUpdateInput, TourUncheckedUpdateInput>
  }

  /**
   * Tour delete
   */
  export type TourDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tour
     */
    select?: TourSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tour
     */
    omit?: TourOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourInclude<ExtArgs> | null
    /**
     * Filter which Tour to delete.
     */
    where: TourWhereUniqueInput
  }

  /**
   * Tour deleteMany
   */
  export type TourDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Tours to delete
     */
    where?: TourWhereInput
    /**
     * Limit how many Tours to delete.
     */
    limit?: number
  }

  /**
   * Tour.artworks
   */
  export type Tour$artworksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourArtwork
     */
    select?: TourArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourArtwork
     */
    omit?: TourArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourArtworkInclude<ExtArgs> | null
    where?: TourArtworkWhereInput
    orderBy?: TourArtworkOrderByWithRelationInput | TourArtworkOrderByWithRelationInput[]
    cursor?: TourArtworkWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TourArtworkScalarFieldEnum | TourArtworkScalarFieldEnum[]
  }

  /**
   * Tour.savedBy
   */
  export type Tour$savedByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedTour
     */
    select?: SavedTourSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedTour
     */
    omit?: SavedTourOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedTourInclude<ExtArgs> | null
    where?: SavedTourWhereInput
    orderBy?: SavedTourOrderByWithRelationInput | SavedTourOrderByWithRelationInput[]
    cursor?: SavedTourWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SavedTourScalarFieldEnum | SavedTourScalarFieldEnum[]
  }

  /**
   * Tour without action
   */
  export type TourDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tour
     */
    select?: TourSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Tour
     */
    omit?: TourOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourInclude<ExtArgs> | null
  }


  /**
   * Model TourArtwork
   */

  export type AggregateTourArtwork = {
    _count: TourArtworkCountAggregateOutputType | null
    _avg: TourArtworkAvgAggregateOutputType | null
    _sum: TourArtworkSumAggregateOutputType | null
    _min: TourArtworkMinAggregateOutputType | null
    _max: TourArtworkMaxAggregateOutputType | null
  }

  export type TourArtworkAvgAggregateOutputType = {
    order: number | null
  }

  export type TourArtworkSumAggregateOutputType = {
    order: number | null
  }

  export type TourArtworkMinAggregateOutputType = {
    tourId: string | null
    artworkId: string | null
    order: number | null
  }

  export type TourArtworkMaxAggregateOutputType = {
    tourId: string | null
    artworkId: string | null
    order: number | null
  }

  export type TourArtworkCountAggregateOutputType = {
    tourId: number
    artworkId: number
    order: number
    _all: number
  }


  export type TourArtworkAvgAggregateInputType = {
    order?: true
  }

  export type TourArtworkSumAggregateInputType = {
    order?: true
  }

  export type TourArtworkMinAggregateInputType = {
    tourId?: true
    artworkId?: true
    order?: true
  }

  export type TourArtworkMaxAggregateInputType = {
    tourId?: true
    artworkId?: true
    order?: true
  }

  export type TourArtworkCountAggregateInputType = {
    tourId?: true
    artworkId?: true
    order?: true
    _all?: true
  }

  export type TourArtworkAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TourArtwork to aggregate.
     */
    where?: TourArtworkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TourArtworks to fetch.
     */
    orderBy?: TourArtworkOrderByWithRelationInput | TourArtworkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TourArtworkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TourArtworks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TourArtworks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TourArtworks
    **/
    _count?: true | TourArtworkCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TourArtworkAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TourArtworkSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TourArtworkMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TourArtworkMaxAggregateInputType
  }

  export type GetTourArtworkAggregateType<T extends TourArtworkAggregateArgs> = {
        [P in keyof T & keyof AggregateTourArtwork]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTourArtwork[P]>
      : GetScalarType<T[P], AggregateTourArtwork[P]>
  }




  export type TourArtworkGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TourArtworkWhereInput
    orderBy?: TourArtworkOrderByWithAggregationInput | TourArtworkOrderByWithAggregationInput[]
    by: TourArtworkScalarFieldEnum[] | TourArtworkScalarFieldEnum
    having?: TourArtworkScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TourArtworkCountAggregateInputType | true
    _avg?: TourArtworkAvgAggregateInputType
    _sum?: TourArtworkSumAggregateInputType
    _min?: TourArtworkMinAggregateInputType
    _max?: TourArtworkMaxAggregateInputType
  }

  export type TourArtworkGroupByOutputType = {
    tourId: string
    artworkId: string
    order: number | null
    _count: TourArtworkCountAggregateOutputType | null
    _avg: TourArtworkAvgAggregateOutputType | null
    _sum: TourArtworkSumAggregateOutputType | null
    _min: TourArtworkMinAggregateOutputType | null
    _max: TourArtworkMaxAggregateOutputType | null
  }

  type GetTourArtworkGroupByPayload<T extends TourArtworkGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TourArtworkGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TourArtworkGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TourArtworkGroupByOutputType[P]>
            : GetScalarType<T[P], TourArtworkGroupByOutputType[P]>
        }
      >
    >


  export type TourArtworkSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    tourId?: boolean
    artworkId?: boolean
    order?: boolean
    tour?: boolean | TourDefaultArgs<ExtArgs>
    artwork?: boolean | ArtworkDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tourArtwork"]>

  export type TourArtworkSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    tourId?: boolean
    artworkId?: boolean
    order?: boolean
    tour?: boolean | TourDefaultArgs<ExtArgs>
    artwork?: boolean | ArtworkDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tourArtwork"]>

  export type TourArtworkSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    tourId?: boolean
    artworkId?: boolean
    order?: boolean
    tour?: boolean | TourDefaultArgs<ExtArgs>
    artwork?: boolean | ArtworkDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tourArtwork"]>

  export type TourArtworkSelectScalar = {
    tourId?: boolean
    artworkId?: boolean
    order?: boolean
  }

  export type TourArtworkOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"tourId" | "artworkId" | "order", ExtArgs["result"]["tourArtwork"]>
  export type TourArtworkInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tour?: boolean | TourDefaultArgs<ExtArgs>
    artwork?: boolean | ArtworkDefaultArgs<ExtArgs>
  }
  export type TourArtworkIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tour?: boolean | TourDefaultArgs<ExtArgs>
    artwork?: boolean | ArtworkDefaultArgs<ExtArgs>
  }
  export type TourArtworkIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tour?: boolean | TourDefaultArgs<ExtArgs>
    artwork?: boolean | ArtworkDefaultArgs<ExtArgs>
  }

  export type $TourArtworkPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TourArtwork"
    objects: {
      tour: Prisma.$TourPayload<ExtArgs>
      artwork: Prisma.$ArtworkPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      tourId: string
      artworkId: string
      order: number | null
    }, ExtArgs["result"]["tourArtwork"]>
    composites: {}
  }

  type TourArtworkGetPayload<S extends boolean | null | undefined | TourArtworkDefaultArgs> = $Result.GetResult<Prisma.$TourArtworkPayload, S>

  type TourArtworkCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TourArtworkFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TourArtworkCountAggregateInputType | true
    }

  export interface TourArtworkDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TourArtwork'], meta: { name: 'TourArtwork' } }
    /**
     * Find zero or one TourArtwork that matches the filter.
     * @param {TourArtworkFindUniqueArgs} args - Arguments to find a TourArtwork
     * @example
     * // Get one TourArtwork
     * const tourArtwork = await prisma.tourArtwork.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TourArtworkFindUniqueArgs>(args: SelectSubset<T, TourArtworkFindUniqueArgs<ExtArgs>>): Prisma__TourArtworkClient<$Result.GetResult<Prisma.$TourArtworkPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TourArtwork that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TourArtworkFindUniqueOrThrowArgs} args - Arguments to find a TourArtwork
     * @example
     * // Get one TourArtwork
     * const tourArtwork = await prisma.tourArtwork.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TourArtworkFindUniqueOrThrowArgs>(args: SelectSubset<T, TourArtworkFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TourArtworkClient<$Result.GetResult<Prisma.$TourArtworkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TourArtwork that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TourArtworkFindFirstArgs} args - Arguments to find a TourArtwork
     * @example
     * // Get one TourArtwork
     * const tourArtwork = await prisma.tourArtwork.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TourArtworkFindFirstArgs>(args?: SelectSubset<T, TourArtworkFindFirstArgs<ExtArgs>>): Prisma__TourArtworkClient<$Result.GetResult<Prisma.$TourArtworkPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TourArtwork that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TourArtworkFindFirstOrThrowArgs} args - Arguments to find a TourArtwork
     * @example
     * // Get one TourArtwork
     * const tourArtwork = await prisma.tourArtwork.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TourArtworkFindFirstOrThrowArgs>(args?: SelectSubset<T, TourArtworkFindFirstOrThrowArgs<ExtArgs>>): Prisma__TourArtworkClient<$Result.GetResult<Prisma.$TourArtworkPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TourArtworks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TourArtworkFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TourArtworks
     * const tourArtworks = await prisma.tourArtwork.findMany()
     * 
     * // Get first 10 TourArtworks
     * const tourArtworks = await prisma.tourArtwork.findMany({ take: 10 })
     * 
     * // Only select the `tourId`
     * const tourArtworkWithTourIdOnly = await prisma.tourArtwork.findMany({ select: { tourId: true } })
     * 
     */
    findMany<T extends TourArtworkFindManyArgs>(args?: SelectSubset<T, TourArtworkFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TourArtworkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TourArtwork.
     * @param {TourArtworkCreateArgs} args - Arguments to create a TourArtwork.
     * @example
     * // Create one TourArtwork
     * const TourArtwork = await prisma.tourArtwork.create({
     *   data: {
     *     // ... data to create a TourArtwork
     *   }
     * })
     * 
     */
    create<T extends TourArtworkCreateArgs>(args: SelectSubset<T, TourArtworkCreateArgs<ExtArgs>>): Prisma__TourArtworkClient<$Result.GetResult<Prisma.$TourArtworkPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TourArtworks.
     * @param {TourArtworkCreateManyArgs} args - Arguments to create many TourArtworks.
     * @example
     * // Create many TourArtworks
     * const tourArtwork = await prisma.tourArtwork.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TourArtworkCreateManyArgs>(args?: SelectSubset<T, TourArtworkCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TourArtworks and returns the data saved in the database.
     * @param {TourArtworkCreateManyAndReturnArgs} args - Arguments to create many TourArtworks.
     * @example
     * // Create many TourArtworks
     * const tourArtwork = await prisma.tourArtwork.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TourArtworks and only return the `tourId`
     * const tourArtworkWithTourIdOnly = await prisma.tourArtwork.createManyAndReturn({
     *   select: { tourId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TourArtworkCreateManyAndReturnArgs>(args?: SelectSubset<T, TourArtworkCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TourArtworkPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TourArtwork.
     * @param {TourArtworkDeleteArgs} args - Arguments to delete one TourArtwork.
     * @example
     * // Delete one TourArtwork
     * const TourArtwork = await prisma.tourArtwork.delete({
     *   where: {
     *     // ... filter to delete one TourArtwork
     *   }
     * })
     * 
     */
    delete<T extends TourArtworkDeleteArgs>(args: SelectSubset<T, TourArtworkDeleteArgs<ExtArgs>>): Prisma__TourArtworkClient<$Result.GetResult<Prisma.$TourArtworkPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TourArtwork.
     * @param {TourArtworkUpdateArgs} args - Arguments to update one TourArtwork.
     * @example
     * // Update one TourArtwork
     * const tourArtwork = await prisma.tourArtwork.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TourArtworkUpdateArgs>(args: SelectSubset<T, TourArtworkUpdateArgs<ExtArgs>>): Prisma__TourArtworkClient<$Result.GetResult<Prisma.$TourArtworkPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TourArtworks.
     * @param {TourArtworkDeleteManyArgs} args - Arguments to filter TourArtworks to delete.
     * @example
     * // Delete a few TourArtworks
     * const { count } = await prisma.tourArtwork.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TourArtworkDeleteManyArgs>(args?: SelectSubset<T, TourArtworkDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TourArtworks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TourArtworkUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TourArtworks
     * const tourArtwork = await prisma.tourArtwork.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TourArtworkUpdateManyArgs>(args: SelectSubset<T, TourArtworkUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TourArtworks and returns the data updated in the database.
     * @param {TourArtworkUpdateManyAndReturnArgs} args - Arguments to update many TourArtworks.
     * @example
     * // Update many TourArtworks
     * const tourArtwork = await prisma.tourArtwork.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TourArtworks and only return the `tourId`
     * const tourArtworkWithTourIdOnly = await prisma.tourArtwork.updateManyAndReturn({
     *   select: { tourId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TourArtworkUpdateManyAndReturnArgs>(args: SelectSubset<T, TourArtworkUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TourArtworkPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TourArtwork.
     * @param {TourArtworkUpsertArgs} args - Arguments to update or create a TourArtwork.
     * @example
     * // Update or create a TourArtwork
     * const tourArtwork = await prisma.tourArtwork.upsert({
     *   create: {
     *     // ... data to create a TourArtwork
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TourArtwork we want to update
     *   }
     * })
     */
    upsert<T extends TourArtworkUpsertArgs>(args: SelectSubset<T, TourArtworkUpsertArgs<ExtArgs>>): Prisma__TourArtworkClient<$Result.GetResult<Prisma.$TourArtworkPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TourArtworks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TourArtworkCountArgs} args - Arguments to filter TourArtworks to count.
     * @example
     * // Count the number of TourArtworks
     * const count = await prisma.tourArtwork.count({
     *   where: {
     *     // ... the filter for the TourArtworks we want to count
     *   }
     * })
    **/
    count<T extends TourArtworkCountArgs>(
      args?: Subset<T, TourArtworkCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TourArtworkCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TourArtwork.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TourArtworkAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TourArtworkAggregateArgs>(args: Subset<T, TourArtworkAggregateArgs>): Prisma.PrismaPromise<GetTourArtworkAggregateType<T>>

    /**
     * Group by TourArtwork.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TourArtworkGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TourArtworkGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TourArtworkGroupByArgs['orderBy'] }
        : { orderBy?: TourArtworkGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TourArtworkGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTourArtworkGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TourArtwork model
   */
  readonly fields: TourArtworkFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TourArtwork.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TourArtworkClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    tour<T extends TourDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TourDefaultArgs<ExtArgs>>): Prisma__TourClient<$Result.GetResult<Prisma.$TourPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    artwork<T extends ArtworkDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ArtworkDefaultArgs<ExtArgs>>): Prisma__ArtworkClient<$Result.GetResult<Prisma.$ArtworkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TourArtwork model
   */
  interface TourArtworkFieldRefs {
    readonly tourId: FieldRef<"TourArtwork", 'String'>
    readonly artworkId: FieldRef<"TourArtwork", 'String'>
    readonly order: FieldRef<"TourArtwork", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * TourArtwork findUnique
   */
  export type TourArtworkFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourArtwork
     */
    select?: TourArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourArtwork
     */
    omit?: TourArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourArtworkInclude<ExtArgs> | null
    /**
     * Filter, which TourArtwork to fetch.
     */
    where: TourArtworkWhereUniqueInput
  }

  /**
   * TourArtwork findUniqueOrThrow
   */
  export type TourArtworkFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourArtwork
     */
    select?: TourArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourArtwork
     */
    omit?: TourArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourArtworkInclude<ExtArgs> | null
    /**
     * Filter, which TourArtwork to fetch.
     */
    where: TourArtworkWhereUniqueInput
  }

  /**
   * TourArtwork findFirst
   */
  export type TourArtworkFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourArtwork
     */
    select?: TourArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourArtwork
     */
    omit?: TourArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourArtworkInclude<ExtArgs> | null
    /**
     * Filter, which TourArtwork to fetch.
     */
    where?: TourArtworkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TourArtworks to fetch.
     */
    orderBy?: TourArtworkOrderByWithRelationInput | TourArtworkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TourArtworks.
     */
    cursor?: TourArtworkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TourArtworks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TourArtworks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TourArtworks.
     */
    distinct?: TourArtworkScalarFieldEnum | TourArtworkScalarFieldEnum[]
  }

  /**
   * TourArtwork findFirstOrThrow
   */
  export type TourArtworkFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourArtwork
     */
    select?: TourArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourArtwork
     */
    omit?: TourArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourArtworkInclude<ExtArgs> | null
    /**
     * Filter, which TourArtwork to fetch.
     */
    where?: TourArtworkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TourArtworks to fetch.
     */
    orderBy?: TourArtworkOrderByWithRelationInput | TourArtworkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TourArtworks.
     */
    cursor?: TourArtworkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TourArtworks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TourArtworks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TourArtworks.
     */
    distinct?: TourArtworkScalarFieldEnum | TourArtworkScalarFieldEnum[]
  }

  /**
   * TourArtwork findMany
   */
  export type TourArtworkFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourArtwork
     */
    select?: TourArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourArtwork
     */
    omit?: TourArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourArtworkInclude<ExtArgs> | null
    /**
     * Filter, which TourArtworks to fetch.
     */
    where?: TourArtworkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TourArtworks to fetch.
     */
    orderBy?: TourArtworkOrderByWithRelationInput | TourArtworkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TourArtworks.
     */
    cursor?: TourArtworkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TourArtworks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TourArtworks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TourArtworks.
     */
    distinct?: TourArtworkScalarFieldEnum | TourArtworkScalarFieldEnum[]
  }

  /**
   * TourArtwork create
   */
  export type TourArtworkCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourArtwork
     */
    select?: TourArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourArtwork
     */
    omit?: TourArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourArtworkInclude<ExtArgs> | null
    /**
     * The data needed to create a TourArtwork.
     */
    data: XOR<TourArtworkCreateInput, TourArtworkUncheckedCreateInput>
  }

  /**
   * TourArtwork createMany
   */
  export type TourArtworkCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TourArtworks.
     */
    data: TourArtworkCreateManyInput | TourArtworkCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TourArtwork createManyAndReturn
   */
  export type TourArtworkCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourArtwork
     */
    select?: TourArtworkSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TourArtwork
     */
    omit?: TourArtworkOmit<ExtArgs> | null
    /**
     * The data used to create many TourArtworks.
     */
    data: TourArtworkCreateManyInput | TourArtworkCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourArtworkIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TourArtwork update
   */
  export type TourArtworkUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourArtwork
     */
    select?: TourArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourArtwork
     */
    omit?: TourArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourArtworkInclude<ExtArgs> | null
    /**
     * The data needed to update a TourArtwork.
     */
    data: XOR<TourArtworkUpdateInput, TourArtworkUncheckedUpdateInput>
    /**
     * Choose, which TourArtwork to update.
     */
    where: TourArtworkWhereUniqueInput
  }

  /**
   * TourArtwork updateMany
   */
  export type TourArtworkUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TourArtworks.
     */
    data: XOR<TourArtworkUpdateManyMutationInput, TourArtworkUncheckedUpdateManyInput>
    /**
     * Filter which TourArtworks to update
     */
    where?: TourArtworkWhereInput
    /**
     * Limit how many TourArtworks to update.
     */
    limit?: number
  }

  /**
   * TourArtwork updateManyAndReturn
   */
  export type TourArtworkUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourArtwork
     */
    select?: TourArtworkSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TourArtwork
     */
    omit?: TourArtworkOmit<ExtArgs> | null
    /**
     * The data used to update TourArtworks.
     */
    data: XOR<TourArtworkUpdateManyMutationInput, TourArtworkUncheckedUpdateManyInput>
    /**
     * Filter which TourArtworks to update
     */
    where?: TourArtworkWhereInput
    /**
     * Limit how many TourArtworks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourArtworkIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * TourArtwork upsert
   */
  export type TourArtworkUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourArtwork
     */
    select?: TourArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourArtwork
     */
    omit?: TourArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourArtworkInclude<ExtArgs> | null
    /**
     * The filter to search for the TourArtwork to update in case it exists.
     */
    where: TourArtworkWhereUniqueInput
    /**
     * In case the TourArtwork found by the `where` argument doesn't exist, create a new TourArtwork with this data.
     */
    create: XOR<TourArtworkCreateInput, TourArtworkUncheckedCreateInput>
    /**
     * In case the TourArtwork was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TourArtworkUpdateInput, TourArtworkUncheckedUpdateInput>
  }

  /**
   * TourArtwork delete
   */
  export type TourArtworkDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourArtwork
     */
    select?: TourArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourArtwork
     */
    omit?: TourArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourArtworkInclude<ExtArgs> | null
    /**
     * Filter which TourArtwork to delete.
     */
    where: TourArtworkWhereUniqueInput
  }

  /**
   * TourArtwork deleteMany
   */
  export type TourArtworkDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TourArtworks to delete
     */
    where?: TourArtworkWhereInput
    /**
     * Limit how many TourArtworks to delete.
     */
    limit?: number
  }

  /**
   * TourArtwork without action
   */
  export type TourArtworkDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourArtwork
     */
    select?: TourArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourArtwork
     */
    omit?: TourArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourArtworkInclude<ExtArgs> | null
  }


  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    level: number | null
    score: number | null
  }

  export type UserSumAggregateOutputType = {
    level: number | null
    score: number | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    firebaseUid: string | null
    displayName: string | null
    email: string | null
    avatarUrl: string | null
    level: number | null
    score: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    firebaseUid: string | null
    displayName: string | null
    email: string | null
    avatarUrl: string | null
    level: number | null
    score: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    firebaseUid: number
    displayName: number
    email: number
    avatarUrl: number
    level: number
    score: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    level?: true
    score?: true
  }

  export type UserSumAggregateInputType = {
    level?: true
    score?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    firebaseUid?: true
    displayName?: true
    email?: true
    avatarUrl?: true
    level?: true
    score?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    firebaseUid?: true
    displayName?: true
    email?: true
    avatarUrl?: true
    level?: true
    score?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    firebaseUid?: true
    displayName?: true
    email?: true
    avatarUrl?: true
    level?: true
    score?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    firebaseUid: string
    displayName: string
    email: string | null
    avatarUrl: string | null
    level: number
    score: number
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    firebaseUid?: boolean
    displayName?: boolean
    email?: boolean
    avatarUrl?: boolean
    level?: boolean
    score?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    savedArtworks?: boolean | User$savedArtworksArgs<ExtArgs>
    savedTours?: boolean | User$savedToursArgs<ExtArgs>
    conversations?: boolean | User$conversationsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    firebaseUid?: boolean
    displayName?: boolean
    email?: boolean
    avatarUrl?: boolean
    level?: boolean
    score?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    firebaseUid?: boolean
    displayName?: boolean
    email?: boolean
    avatarUrl?: boolean
    level?: boolean
    score?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    firebaseUid?: boolean
    displayName?: boolean
    email?: boolean
    avatarUrl?: boolean
    level?: boolean
    score?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "firebaseUid" | "displayName" | "email" | "avatarUrl" | "level" | "score" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    savedArtworks?: boolean | User$savedArtworksArgs<ExtArgs>
    savedTours?: boolean | User$savedToursArgs<ExtArgs>
    conversations?: boolean | User$conversationsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      savedArtworks: Prisma.$SavedArtworkPayload<ExtArgs>[]
      savedTours: Prisma.$SavedTourPayload<ExtArgs>[]
      conversations: Prisma.$AssistantConversationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      firebaseUid: string
      displayName: string
      email: string | null
      avatarUrl: string | null
      level: number
      score: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    savedArtworks<T extends User$savedArtworksArgs<ExtArgs> = {}>(args?: Subset<T, User$savedArtworksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SavedArtworkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    savedTours<T extends User$savedToursArgs<ExtArgs> = {}>(args?: Subset<T, User$savedToursArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SavedTourPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    conversations<T extends User$conversationsArgs<ExtArgs> = {}>(args?: Subset<T, User$conversationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssistantConversationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly firebaseUid: FieldRef<"User", 'String'>
    readonly displayName: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly avatarUrl: FieldRef<"User", 'String'>
    readonly level: FieldRef<"User", 'Int'>
    readonly score: FieldRef<"User", 'Int'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.savedArtworks
   */
  export type User$savedArtworksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedArtwork
     */
    select?: SavedArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedArtwork
     */
    omit?: SavedArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedArtworkInclude<ExtArgs> | null
    where?: SavedArtworkWhereInput
    orderBy?: SavedArtworkOrderByWithRelationInput | SavedArtworkOrderByWithRelationInput[]
    cursor?: SavedArtworkWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SavedArtworkScalarFieldEnum | SavedArtworkScalarFieldEnum[]
  }

  /**
   * User.savedTours
   */
  export type User$savedToursArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedTour
     */
    select?: SavedTourSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedTour
     */
    omit?: SavedTourOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedTourInclude<ExtArgs> | null
    where?: SavedTourWhereInput
    orderBy?: SavedTourOrderByWithRelationInput | SavedTourOrderByWithRelationInput[]
    cursor?: SavedTourWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SavedTourScalarFieldEnum | SavedTourScalarFieldEnum[]
  }

  /**
   * User.conversations
   */
  export type User$conversationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantConversation
     */
    select?: AssistantConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantConversation
     */
    omit?: AssistantConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantConversationInclude<ExtArgs> | null
    where?: AssistantConversationWhereInput
    orderBy?: AssistantConversationOrderByWithRelationInput | AssistantConversationOrderByWithRelationInput[]
    cursor?: AssistantConversationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AssistantConversationScalarFieldEnum | AssistantConversationScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model SavedArtwork
   */

  export type AggregateSavedArtwork = {
    _count: SavedArtworkCountAggregateOutputType | null
    _min: SavedArtworkMinAggregateOutputType | null
    _max: SavedArtworkMaxAggregateOutputType | null
  }

  export type SavedArtworkMinAggregateOutputType = {
    userId: string | null
    artworkId: string | null
    createdAt: Date | null
  }

  export type SavedArtworkMaxAggregateOutputType = {
    userId: string | null
    artworkId: string | null
    createdAt: Date | null
  }

  export type SavedArtworkCountAggregateOutputType = {
    userId: number
    artworkId: number
    createdAt: number
    _all: number
  }


  export type SavedArtworkMinAggregateInputType = {
    userId?: true
    artworkId?: true
    createdAt?: true
  }

  export type SavedArtworkMaxAggregateInputType = {
    userId?: true
    artworkId?: true
    createdAt?: true
  }

  export type SavedArtworkCountAggregateInputType = {
    userId?: true
    artworkId?: true
    createdAt?: true
    _all?: true
  }

  export type SavedArtworkAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SavedArtwork to aggregate.
     */
    where?: SavedArtworkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SavedArtworks to fetch.
     */
    orderBy?: SavedArtworkOrderByWithRelationInput | SavedArtworkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SavedArtworkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SavedArtworks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SavedArtworks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SavedArtworks
    **/
    _count?: true | SavedArtworkCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SavedArtworkMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SavedArtworkMaxAggregateInputType
  }

  export type GetSavedArtworkAggregateType<T extends SavedArtworkAggregateArgs> = {
        [P in keyof T & keyof AggregateSavedArtwork]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSavedArtwork[P]>
      : GetScalarType<T[P], AggregateSavedArtwork[P]>
  }




  export type SavedArtworkGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SavedArtworkWhereInput
    orderBy?: SavedArtworkOrderByWithAggregationInput | SavedArtworkOrderByWithAggregationInput[]
    by: SavedArtworkScalarFieldEnum[] | SavedArtworkScalarFieldEnum
    having?: SavedArtworkScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SavedArtworkCountAggregateInputType | true
    _min?: SavedArtworkMinAggregateInputType
    _max?: SavedArtworkMaxAggregateInputType
  }

  export type SavedArtworkGroupByOutputType = {
    userId: string
    artworkId: string
    createdAt: Date
    _count: SavedArtworkCountAggregateOutputType | null
    _min: SavedArtworkMinAggregateOutputType | null
    _max: SavedArtworkMaxAggregateOutputType | null
  }

  type GetSavedArtworkGroupByPayload<T extends SavedArtworkGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SavedArtworkGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SavedArtworkGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SavedArtworkGroupByOutputType[P]>
            : GetScalarType<T[P], SavedArtworkGroupByOutputType[P]>
        }
      >
    >


  export type SavedArtworkSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    artworkId?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    artwork?: boolean | ArtworkDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["savedArtwork"]>

  export type SavedArtworkSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    artworkId?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    artwork?: boolean | ArtworkDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["savedArtwork"]>

  export type SavedArtworkSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    artworkId?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    artwork?: boolean | ArtworkDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["savedArtwork"]>

  export type SavedArtworkSelectScalar = {
    userId?: boolean
    artworkId?: boolean
    createdAt?: boolean
  }

  export type SavedArtworkOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"userId" | "artworkId" | "createdAt", ExtArgs["result"]["savedArtwork"]>
  export type SavedArtworkInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    artwork?: boolean | ArtworkDefaultArgs<ExtArgs>
  }
  export type SavedArtworkIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    artwork?: boolean | ArtworkDefaultArgs<ExtArgs>
  }
  export type SavedArtworkIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    artwork?: boolean | ArtworkDefaultArgs<ExtArgs>
  }

  export type $SavedArtworkPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SavedArtwork"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      artwork: Prisma.$ArtworkPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      userId: string
      artworkId: string
      createdAt: Date
    }, ExtArgs["result"]["savedArtwork"]>
    composites: {}
  }

  type SavedArtworkGetPayload<S extends boolean | null | undefined | SavedArtworkDefaultArgs> = $Result.GetResult<Prisma.$SavedArtworkPayload, S>

  type SavedArtworkCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SavedArtworkFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SavedArtworkCountAggregateInputType | true
    }

  export interface SavedArtworkDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SavedArtwork'], meta: { name: 'SavedArtwork' } }
    /**
     * Find zero or one SavedArtwork that matches the filter.
     * @param {SavedArtworkFindUniqueArgs} args - Arguments to find a SavedArtwork
     * @example
     * // Get one SavedArtwork
     * const savedArtwork = await prisma.savedArtwork.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SavedArtworkFindUniqueArgs>(args: SelectSubset<T, SavedArtworkFindUniqueArgs<ExtArgs>>): Prisma__SavedArtworkClient<$Result.GetResult<Prisma.$SavedArtworkPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SavedArtwork that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SavedArtworkFindUniqueOrThrowArgs} args - Arguments to find a SavedArtwork
     * @example
     * // Get one SavedArtwork
     * const savedArtwork = await prisma.savedArtwork.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SavedArtworkFindUniqueOrThrowArgs>(args: SelectSubset<T, SavedArtworkFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SavedArtworkClient<$Result.GetResult<Prisma.$SavedArtworkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SavedArtwork that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SavedArtworkFindFirstArgs} args - Arguments to find a SavedArtwork
     * @example
     * // Get one SavedArtwork
     * const savedArtwork = await prisma.savedArtwork.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SavedArtworkFindFirstArgs>(args?: SelectSubset<T, SavedArtworkFindFirstArgs<ExtArgs>>): Prisma__SavedArtworkClient<$Result.GetResult<Prisma.$SavedArtworkPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SavedArtwork that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SavedArtworkFindFirstOrThrowArgs} args - Arguments to find a SavedArtwork
     * @example
     * // Get one SavedArtwork
     * const savedArtwork = await prisma.savedArtwork.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SavedArtworkFindFirstOrThrowArgs>(args?: SelectSubset<T, SavedArtworkFindFirstOrThrowArgs<ExtArgs>>): Prisma__SavedArtworkClient<$Result.GetResult<Prisma.$SavedArtworkPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SavedArtworks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SavedArtworkFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SavedArtworks
     * const savedArtworks = await prisma.savedArtwork.findMany()
     * 
     * // Get first 10 SavedArtworks
     * const savedArtworks = await prisma.savedArtwork.findMany({ take: 10 })
     * 
     * // Only select the `userId`
     * const savedArtworkWithUserIdOnly = await prisma.savedArtwork.findMany({ select: { userId: true } })
     * 
     */
    findMany<T extends SavedArtworkFindManyArgs>(args?: SelectSubset<T, SavedArtworkFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SavedArtworkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SavedArtwork.
     * @param {SavedArtworkCreateArgs} args - Arguments to create a SavedArtwork.
     * @example
     * // Create one SavedArtwork
     * const SavedArtwork = await prisma.savedArtwork.create({
     *   data: {
     *     // ... data to create a SavedArtwork
     *   }
     * })
     * 
     */
    create<T extends SavedArtworkCreateArgs>(args: SelectSubset<T, SavedArtworkCreateArgs<ExtArgs>>): Prisma__SavedArtworkClient<$Result.GetResult<Prisma.$SavedArtworkPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SavedArtworks.
     * @param {SavedArtworkCreateManyArgs} args - Arguments to create many SavedArtworks.
     * @example
     * // Create many SavedArtworks
     * const savedArtwork = await prisma.savedArtwork.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SavedArtworkCreateManyArgs>(args?: SelectSubset<T, SavedArtworkCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SavedArtworks and returns the data saved in the database.
     * @param {SavedArtworkCreateManyAndReturnArgs} args - Arguments to create many SavedArtworks.
     * @example
     * // Create many SavedArtworks
     * const savedArtwork = await prisma.savedArtwork.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SavedArtworks and only return the `userId`
     * const savedArtworkWithUserIdOnly = await prisma.savedArtwork.createManyAndReturn({
     *   select: { userId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SavedArtworkCreateManyAndReturnArgs>(args?: SelectSubset<T, SavedArtworkCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SavedArtworkPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SavedArtwork.
     * @param {SavedArtworkDeleteArgs} args - Arguments to delete one SavedArtwork.
     * @example
     * // Delete one SavedArtwork
     * const SavedArtwork = await prisma.savedArtwork.delete({
     *   where: {
     *     // ... filter to delete one SavedArtwork
     *   }
     * })
     * 
     */
    delete<T extends SavedArtworkDeleteArgs>(args: SelectSubset<T, SavedArtworkDeleteArgs<ExtArgs>>): Prisma__SavedArtworkClient<$Result.GetResult<Prisma.$SavedArtworkPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SavedArtwork.
     * @param {SavedArtworkUpdateArgs} args - Arguments to update one SavedArtwork.
     * @example
     * // Update one SavedArtwork
     * const savedArtwork = await prisma.savedArtwork.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SavedArtworkUpdateArgs>(args: SelectSubset<T, SavedArtworkUpdateArgs<ExtArgs>>): Prisma__SavedArtworkClient<$Result.GetResult<Prisma.$SavedArtworkPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SavedArtworks.
     * @param {SavedArtworkDeleteManyArgs} args - Arguments to filter SavedArtworks to delete.
     * @example
     * // Delete a few SavedArtworks
     * const { count } = await prisma.savedArtwork.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SavedArtworkDeleteManyArgs>(args?: SelectSubset<T, SavedArtworkDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SavedArtworks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SavedArtworkUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SavedArtworks
     * const savedArtwork = await prisma.savedArtwork.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SavedArtworkUpdateManyArgs>(args: SelectSubset<T, SavedArtworkUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SavedArtworks and returns the data updated in the database.
     * @param {SavedArtworkUpdateManyAndReturnArgs} args - Arguments to update many SavedArtworks.
     * @example
     * // Update many SavedArtworks
     * const savedArtwork = await prisma.savedArtwork.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SavedArtworks and only return the `userId`
     * const savedArtworkWithUserIdOnly = await prisma.savedArtwork.updateManyAndReturn({
     *   select: { userId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SavedArtworkUpdateManyAndReturnArgs>(args: SelectSubset<T, SavedArtworkUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SavedArtworkPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SavedArtwork.
     * @param {SavedArtworkUpsertArgs} args - Arguments to update or create a SavedArtwork.
     * @example
     * // Update or create a SavedArtwork
     * const savedArtwork = await prisma.savedArtwork.upsert({
     *   create: {
     *     // ... data to create a SavedArtwork
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SavedArtwork we want to update
     *   }
     * })
     */
    upsert<T extends SavedArtworkUpsertArgs>(args: SelectSubset<T, SavedArtworkUpsertArgs<ExtArgs>>): Prisma__SavedArtworkClient<$Result.GetResult<Prisma.$SavedArtworkPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SavedArtworks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SavedArtworkCountArgs} args - Arguments to filter SavedArtworks to count.
     * @example
     * // Count the number of SavedArtworks
     * const count = await prisma.savedArtwork.count({
     *   where: {
     *     // ... the filter for the SavedArtworks we want to count
     *   }
     * })
    **/
    count<T extends SavedArtworkCountArgs>(
      args?: Subset<T, SavedArtworkCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SavedArtworkCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SavedArtwork.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SavedArtworkAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SavedArtworkAggregateArgs>(args: Subset<T, SavedArtworkAggregateArgs>): Prisma.PrismaPromise<GetSavedArtworkAggregateType<T>>

    /**
     * Group by SavedArtwork.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SavedArtworkGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SavedArtworkGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SavedArtworkGroupByArgs['orderBy'] }
        : { orderBy?: SavedArtworkGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SavedArtworkGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSavedArtworkGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SavedArtwork model
   */
  readonly fields: SavedArtworkFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SavedArtwork.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SavedArtworkClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    artwork<T extends ArtworkDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ArtworkDefaultArgs<ExtArgs>>): Prisma__ArtworkClient<$Result.GetResult<Prisma.$ArtworkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SavedArtwork model
   */
  interface SavedArtworkFieldRefs {
    readonly userId: FieldRef<"SavedArtwork", 'String'>
    readonly artworkId: FieldRef<"SavedArtwork", 'String'>
    readonly createdAt: FieldRef<"SavedArtwork", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SavedArtwork findUnique
   */
  export type SavedArtworkFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedArtwork
     */
    select?: SavedArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedArtwork
     */
    omit?: SavedArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedArtworkInclude<ExtArgs> | null
    /**
     * Filter, which SavedArtwork to fetch.
     */
    where: SavedArtworkWhereUniqueInput
  }

  /**
   * SavedArtwork findUniqueOrThrow
   */
  export type SavedArtworkFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedArtwork
     */
    select?: SavedArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedArtwork
     */
    omit?: SavedArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedArtworkInclude<ExtArgs> | null
    /**
     * Filter, which SavedArtwork to fetch.
     */
    where: SavedArtworkWhereUniqueInput
  }

  /**
   * SavedArtwork findFirst
   */
  export type SavedArtworkFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedArtwork
     */
    select?: SavedArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedArtwork
     */
    omit?: SavedArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedArtworkInclude<ExtArgs> | null
    /**
     * Filter, which SavedArtwork to fetch.
     */
    where?: SavedArtworkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SavedArtworks to fetch.
     */
    orderBy?: SavedArtworkOrderByWithRelationInput | SavedArtworkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SavedArtworks.
     */
    cursor?: SavedArtworkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SavedArtworks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SavedArtworks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SavedArtworks.
     */
    distinct?: SavedArtworkScalarFieldEnum | SavedArtworkScalarFieldEnum[]
  }

  /**
   * SavedArtwork findFirstOrThrow
   */
  export type SavedArtworkFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedArtwork
     */
    select?: SavedArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedArtwork
     */
    omit?: SavedArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedArtworkInclude<ExtArgs> | null
    /**
     * Filter, which SavedArtwork to fetch.
     */
    where?: SavedArtworkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SavedArtworks to fetch.
     */
    orderBy?: SavedArtworkOrderByWithRelationInput | SavedArtworkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SavedArtworks.
     */
    cursor?: SavedArtworkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SavedArtworks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SavedArtworks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SavedArtworks.
     */
    distinct?: SavedArtworkScalarFieldEnum | SavedArtworkScalarFieldEnum[]
  }

  /**
   * SavedArtwork findMany
   */
  export type SavedArtworkFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedArtwork
     */
    select?: SavedArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedArtwork
     */
    omit?: SavedArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedArtworkInclude<ExtArgs> | null
    /**
     * Filter, which SavedArtworks to fetch.
     */
    where?: SavedArtworkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SavedArtworks to fetch.
     */
    orderBy?: SavedArtworkOrderByWithRelationInput | SavedArtworkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SavedArtworks.
     */
    cursor?: SavedArtworkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SavedArtworks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SavedArtworks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SavedArtworks.
     */
    distinct?: SavedArtworkScalarFieldEnum | SavedArtworkScalarFieldEnum[]
  }

  /**
   * SavedArtwork create
   */
  export type SavedArtworkCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedArtwork
     */
    select?: SavedArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedArtwork
     */
    omit?: SavedArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedArtworkInclude<ExtArgs> | null
    /**
     * The data needed to create a SavedArtwork.
     */
    data: XOR<SavedArtworkCreateInput, SavedArtworkUncheckedCreateInput>
  }

  /**
   * SavedArtwork createMany
   */
  export type SavedArtworkCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SavedArtworks.
     */
    data: SavedArtworkCreateManyInput | SavedArtworkCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SavedArtwork createManyAndReturn
   */
  export type SavedArtworkCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedArtwork
     */
    select?: SavedArtworkSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SavedArtwork
     */
    omit?: SavedArtworkOmit<ExtArgs> | null
    /**
     * The data used to create many SavedArtworks.
     */
    data: SavedArtworkCreateManyInput | SavedArtworkCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedArtworkIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SavedArtwork update
   */
  export type SavedArtworkUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedArtwork
     */
    select?: SavedArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedArtwork
     */
    omit?: SavedArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedArtworkInclude<ExtArgs> | null
    /**
     * The data needed to update a SavedArtwork.
     */
    data: XOR<SavedArtworkUpdateInput, SavedArtworkUncheckedUpdateInput>
    /**
     * Choose, which SavedArtwork to update.
     */
    where: SavedArtworkWhereUniqueInput
  }

  /**
   * SavedArtwork updateMany
   */
  export type SavedArtworkUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SavedArtworks.
     */
    data: XOR<SavedArtworkUpdateManyMutationInput, SavedArtworkUncheckedUpdateManyInput>
    /**
     * Filter which SavedArtworks to update
     */
    where?: SavedArtworkWhereInput
    /**
     * Limit how many SavedArtworks to update.
     */
    limit?: number
  }

  /**
   * SavedArtwork updateManyAndReturn
   */
  export type SavedArtworkUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedArtwork
     */
    select?: SavedArtworkSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SavedArtwork
     */
    omit?: SavedArtworkOmit<ExtArgs> | null
    /**
     * The data used to update SavedArtworks.
     */
    data: XOR<SavedArtworkUpdateManyMutationInput, SavedArtworkUncheckedUpdateManyInput>
    /**
     * Filter which SavedArtworks to update
     */
    where?: SavedArtworkWhereInput
    /**
     * Limit how many SavedArtworks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedArtworkIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SavedArtwork upsert
   */
  export type SavedArtworkUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedArtwork
     */
    select?: SavedArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedArtwork
     */
    omit?: SavedArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedArtworkInclude<ExtArgs> | null
    /**
     * The filter to search for the SavedArtwork to update in case it exists.
     */
    where: SavedArtworkWhereUniqueInput
    /**
     * In case the SavedArtwork found by the `where` argument doesn't exist, create a new SavedArtwork with this data.
     */
    create: XOR<SavedArtworkCreateInput, SavedArtworkUncheckedCreateInput>
    /**
     * In case the SavedArtwork was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SavedArtworkUpdateInput, SavedArtworkUncheckedUpdateInput>
  }

  /**
   * SavedArtwork delete
   */
  export type SavedArtworkDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedArtwork
     */
    select?: SavedArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedArtwork
     */
    omit?: SavedArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedArtworkInclude<ExtArgs> | null
    /**
     * Filter which SavedArtwork to delete.
     */
    where: SavedArtworkWhereUniqueInput
  }

  /**
   * SavedArtwork deleteMany
   */
  export type SavedArtworkDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SavedArtworks to delete
     */
    where?: SavedArtworkWhereInput
    /**
     * Limit how many SavedArtworks to delete.
     */
    limit?: number
  }

  /**
   * SavedArtwork without action
   */
  export type SavedArtworkDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedArtwork
     */
    select?: SavedArtworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedArtwork
     */
    omit?: SavedArtworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedArtworkInclude<ExtArgs> | null
  }


  /**
   * Model SavedTour
   */

  export type AggregateSavedTour = {
    _count: SavedTourCountAggregateOutputType | null
    _min: SavedTourMinAggregateOutputType | null
    _max: SavedTourMaxAggregateOutputType | null
  }

  export type SavedTourMinAggregateOutputType = {
    userId: string | null
    tourId: string | null
    createdAt: Date | null
  }

  export type SavedTourMaxAggregateOutputType = {
    userId: string | null
    tourId: string | null
    createdAt: Date | null
  }

  export type SavedTourCountAggregateOutputType = {
    userId: number
    tourId: number
    createdAt: number
    _all: number
  }


  export type SavedTourMinAggregateInputType = {
    userId?: true
    tourId?: true
    createdAt?: true
  }

  export type SavedTourMaxAggregateInputType = {
    userId?: true
    tourId?: true
    createdAt?: true
  }

  export type SavedTourCountAggregateInputType = {
    userId?: true
    tourId?: true
    createdAt?: true
    _all?: true
  }

  export type SavedTourAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SavedTour to aggregate.
     */
    where?: SavedTourWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SavedTours to fetch.
     */
    orderBy?: SavedTourOrderByWithRelationInput | SavedTourOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SavedTourWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SavedTours from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SavedTours.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SavedTours
    **/
    _count?: true | SavedTourCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SavedTourMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SavedTourMaxAggregateInputType
  }

  export type GetSavedTourAggregateType<T extends SavedTourAggregateArgs> = {
        [P in keyof T & keyof AggregateSavedTour]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSavedTour[P]>
      : GetScalarType<T[P], AggregateSavedTour[P]>
  }




  export type SavedTourGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SavedTourWhereInput
    orderBy?: SavedTourOrderByWithAggregationInput | SavedTourOrderByWithAggregationInput[]
    by: SavedTourScalarFieldEnum[] | SavedTourScalarFieldEnum
    having?: SavedTourScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SavedTourCountAggregateInputType | true
    _min?: SavedTourMinAggregateInputType
    _max?: SavedTourMaxAggregateInputType
  }

  export type SavedTourGroupByOutputType = {
    userId: string
    tourId: string
    createdAt: Date
    _count: SavedTourCountAggregateOutputType | null
    _min: SavedTourMinAggregateOutputType | null
    _max: SavedTourMaxAggregateOutputType | null
  }

  type GetSavedTourGroupByPayload<T extends SavedTourGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SavedTourGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SavedTourGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SavedTourGroupByOutputType[P]>
            : GetScalarType<T[P], SavedTourGroupByOutputType[P]>
        }
      >
    >


  export type SavedTourSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    tourId?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    tour?: boolean | TourDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["savedTour"]>

  export type SavedTourSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    tourId?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    tour?: boolean | TourDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["savedTour"]>

  export type SavedTourSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    tourId?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    tour?: boolean | TourDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["savedTour"]>

  export type SavedTourSelectScalar = {
    userId?: boolean
    tourId?: boolean
    createdAt?: boolean
  }

  export type SavedTourOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"userId" | "tourId" | "createdAt", ExtArgs["result"]["savedTour"]>
  export type SavedTourInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    tour?: boolean | TourDefaultArgs<ExtArgs>
  }
  export type SavedTourIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    tour?: boolean | TourDefaultArgs<ExtArgs>
  }
  export type SavedTourIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    tour?: boolean | TourDefaultArgs<ExtArgs>
  }

  export type $SavedTourPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SavedTour"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      tour: Prisma.$TourPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      userId: string
      tourId: string
      createdAt: Date
    }, ExtArgs["result"]["savedTour"]>
    composites: {}
  }

  type SavedTourGetPayload<S extends boolean | null | undefined | SavedTourDefaultArgs> = $Result.GetResult<Prisma.$SavedTourPayload, S>

  type SavedTourCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SavedTourFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SavedTourCountAggregateInputType | true
    }

  export interface SavedTourDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SavedTour'], meta: { name: 'SavedTour' } }
    /**
     * Find zero or one SavedTour that matches the filter.
     * @param {SavedTourFindUniqueArgs} args - Arguments to find a SavedTour
     * @example
     * // Get one SavedTour
     * const savedTour = await prisma.savedTour.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SavedTourFindUniqueArgs>(args: SelectSubset<T, SavedTourFindUniqueArgs<ExtArgs>>): Prisma__SavedTourClient<$Result.GetResult<Prisma.$SavedTourPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SavedTour that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SavedTourFindUniqueOrThrowArgs} args - Arguments to find a SavedTour
     * @example
     * // Get one SavedTour
     * const savedTour = await prisma.savedTour.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SavedTourFindUniqueOrThrowArgs>(args: SelectSubset<T, SavedTourFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SavedTourClient<$Result.GetResult<Prisma.$SavedTourPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SavedTour that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SavedTourFindFirstArgs} args - Arguments to find a SavedTour
     * @example
     * // Get one SavedTour
     * const savedTour = await prisma.savedTour.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SavedTourFindFirstArgs>(args?: SelectSubset<T, SavedTourFindFirstArgs<ExtArgs>>): Prisma__SavedTourClient<$Result.GetResult<Prisma.$SavedTourPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SavedTour that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SavedTourFindFirstOrThrowArgs} args - Arguments to find a SavedTour
     * @example
     * // Get one SavedTour
     * const savedTour = await prisma.savedTour.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SavedTourFindFirstOrThrowArgs>(args?: SelectSubset<T, SavedTourFindFirstOrThrowArgs<ExtArgs>>): Prisma__SavedTourClient<$Result.GetResult<Prisma.$SavedTourPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SavedTours that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SavedTourFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SavedTours
     * const savedTours = await prisma.savedTour.findMany()
     * 
     * // Get first 10 SavedTours
     * const savedTours = await prisma.savedTour.findMany({ take: 10 })
     * 
     * // Only select the `userId`
     * const savedTourWithUserIdOnly = await prisma.savedTour.findMany({ select: { userId: true } })
     * 
     */
    findMany<T extends SavedTourFindManyArgs>(args?: SelectSubset<T, SavedTourFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SavedTourPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SavedTour.
     * @param {SavedTourCreateArgs} args - Arguments to create a SavedTour.
     * @example
     * // Create one SavedTour
     * const SavedTour = await prisma.savedTour.create({
     *   data: {
     *     // ... data to create a SavedTour
     *   }
     * })
     * 
     */
    create<T extends SavedTourCreateArgs>(args: SelectSubset<T, SavedTourCreateArgs<ExtArgs>>): Prisma__SavedTourClient<$Result.GetResult<Prisma.$SavedTourPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SavedTours.
     * @param {SavedTourCreateManyArgs} args - Arguments to create many SavedTours.
     * @example
     * // Create many SavedTours
     * const savedTour = await prisma.savedTour.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SavedTourCreateManyArgs>(args?: SelectSubset<T, SavedTourCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SavedTours and returns the data saved in the database.
     * @param {SavedTourCreateManyAndReturnArgs} args - Arguments to create many SavedTours.
     * @example
     * // Create many SavedTours
     * const savedTour = await prisma.savedTour.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SavedTours and only return the `userId`
     * const savedTourWithUserIdOnly = await prisma.savedTour.createManyAndReturn({
     *   select: { userId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SavedTourCreateManyAndReturnArgs>(args?: SelectSubset<T, SavedTourCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SavedTourPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SavedTour.
     * @param {SavedTourDeleteArgs} args - Arguments to delete one SavedTour.
     * @example
     * // Delete one SavedTour
     * const SavedTour = await prisma.savedTour.delete({
     *   where: {
     *     // ... filter to delete one SavedTour
     *   }
     * })
     * 
     */
    delete<T extends SavedTourDeleteArgs>(args: SelectSubset<T, SavedTourDeleteArgs<ExtArgs>>): Prisma__SavedTourClient<$Result.GetResult<Prisma.$SavedTourPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SavedTour.
     * @param {SavedTourUpdateArgs} args - Arguments to update one SavedTour.
     * @example
     * // Update one SavedTour
     * const savedTour = await prisma.savedTour.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SavedTourUpdateArgs>(args: SelectSubset<T, SavedTourUpdateArgs<ExtArgs>>): Prisma__SavedTourClient<$Result.GetResult<Prisma.$SavedTourPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SavedTours.
     * @param {SavedTourDeleteManyArgs} args - Arguments to filter SavedTours to delete.
     * @example
     * // Delete a few SavedTours
     * const { count } = await prisma.savedTour.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SavedTourDeleteManyArgs>(args?: SelectSubset<T, SavedTourDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SavedTours.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SavedTourUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SavedTours
     * const savedTour = await prisma.savedTour.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SavedTourUpdateManyArgs>(args: SelectSubset<T, SavedTourUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SavedTours and returns the data updated in the database.
     * @param {SavedTourUpdateManyAndReturnArgs} args - Arguments to update many SavedTours.
     * @example
     * // Update many SavedTours
     * const savedTour = await prisma.savedTour.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SavedTours and only return the `userId`
     * const savedTourWithUserIdOnly = await prisma.savedTour.updateManyAndReturn({
     *   select: { userId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SavedTourUpdateManyAndReturnArgs>(args: SelectSubset<T, SavedTourUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SavedTourPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SavedTour.
     * @param {SavedTourUpsertArgs} args - Arguments to update or create a SavedTour.
     * @example
     * // Update or create a SavedTour
     * const savedTour = await prisma.savedTour.upsert({
     *   create: {
     *     // ... data to create a SavedTour
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SavedTour we want to update
     *   }
     * })
     */
    upsert<T extends SavedTourUpsertArgs>(args: SelectSubset<T, SavedTourUpsertArgs<ExtArgs>>): Prisma__SavedTourClient<$Result.GetResult<Prisma.$SavedTourPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SavedTours.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SavedTourCountArgs} args - Arguments to filter SavedTours to count.
     * @example
     * // Count the number of SavedTours
     * const count = await prisma.savedTour.count({
     *   where: {
     *     // ... the filter for the SavedTours we want to count
     *   }
     * })
    **/
    count<T extends SavedTourCountArgs>(
      args?: Subset<T, SavedTourCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SavedTourCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SavedTour.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SavedTourAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SavedTourAggregateArgs>(args: Subset<T, SavedTourAggregateArgs>): Prisma.PrismaPromise<GetSavedTourAggregateType<T>>

    /**
     * Group by SavedTour.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SavedTourGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SavedTourGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SavedTourGroupByArgs['orderBy'] }
        : { orderBy?: SavedTourGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SavedTourGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSavedTourGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SavedTour model
   */
  readonly fields: SavedTourFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SavedTour.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SavedTourClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    tour<T extends TourDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TourDefaultArgs<ExtArgs>>): Prisma__TourClient<$Result.GetResult<Prisma.$TourPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SavedTour model
   */
  interface SavedTourFieldRefs {
    readonly userId: FieldRef<"SavedTour", 'String'>
    readonly tourId: FieldRef<"SavedTour", 'String'>
    readonly createdAt: FieldRef<"SavedTour", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SavedTour findUnique
   */
  export type SavedTourFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedTour
     */
    select?: SavedTourSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedTour
     */
    omit?: SavedTourOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedTourInclude<ExtArgs> | null
    /**
     * Filter, which SavedTour to fetch.
     */
    where: SavedTourWhereUniqueInput
  }

  /**
   * SavedTour findUniqueOrThrow
   */
  export type SavedTourFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedTour
     */
    select?: SavedTourSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedTour
     */
    omit?: SavedTourOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedTourInclude<ExtArgs> | null
    /**
     * Filter, which SavedTour to fetch.
     */
    where: SavedTourWhereUniqueInput
  }

  /**
   * SavedTour findFirst
   */
  export type SavedTourFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedTour
     */
    select?: SavedTourSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedTour
     */
    omit?: SavedTourOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedTourInclude<ExtArgs> | null
    /**
     * Filter, which SavedTour to fetch.
     */
    where?: SavedTourWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SavedTours to fetch.
     */
    orderBy?: SavedTourOrderByWithRelationInput | SavedTourOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SavedTours.
     */
    cursor?: SavedTourWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SavedTours from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SavedTours.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SavedTours.
     */
    distinct?: SavedTourScalarFieldEnum | SavedTourScalarFieldEnum[]
  }

  /**
   * SavedTour findFirstOrThrow
   */
  export type SavedTourFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedTour
     */
    select?: SavedTourSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedTour
     */
    omit?: SavedTourOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedTourInclude<ExtArgs> | null
    /**
     * Filter, which SavedTour to fetch.
     */
    where?: SavedTourWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SavedTours to fetch.
     */
    orderBy?: SavedTourOrderByWithRelationInput | SavedTourOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SavedTours.
     */
    cursor?: SavedTourWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SavedTours from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SavedTours.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SavedTours.
     */
    distinct?: SavedTourScalarFieldEnum | SavedTourScalarFieldEnum[]
  }

  /**
   * SavedTour findMany
   */
  export type SavedTourFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedTour
     */
    select?: SavedTourSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedTour
     */
    omit?: SavedTourOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedTourInclude<ExtArgs> | null
    /**
     * Filter, which SavedTours to fetch.
     */
    where?: SavedTourWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SavedTours to fetch.
     */
    orderBy?: SavedTourOrderByWithRelationInput | SavedTourOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SavedTours.
     */
    cursor?: SavedTourWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SavedTours from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SavedTours.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SavedTours.
     */
    distinct?: SavedTourScalarFieldEnum | SavedTourScalarFieldEnum[]
  }

  /**
   * SavedTour create
   */
  export type SavedTourCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedTour
     */
    select?: SavedTourSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedTour
     */
    omit?: SavedTourOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedTourInclude<ExtArgs> | null
    /**
     * The data needed to create a SavedTour.
     */
    data: XOR<SavedTourCreateInput, SavedTourUncheckedCreateInput>
  }

  /**
   * SavedTour createMany
   */
  export type SavedTourCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SavedTours.
     */
    data: SavedTourCreateManyInput | SavedTourCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SavedTour createManyAndReturn
   */
  export type SavedTourCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedTour
     */
    select?: SavedTourSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SavedTour
     */
    omit?: SavedTourOmit<ExtArgs> | null
    /**
     * The data used to create many SavedTours.
     */
    data: SavedTourCreateManyInput | SavedTourCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedTourIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SavedTour update
   */
  export type SavedTourUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedTour
     */
    select?: SavedTourSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedTour
     */
    omit?: SavedTourOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedTourInclude<ExtArgs> | null
    /**
     * The data needed to update a SavedTour.
     */
    data: XOR<SavedTourUpdateInput, SavedTourUncheckedUpdateInput>
    /**
     * Choose, which SavedTour to update.
     */
    where: SavedTourWhereUniqueInput
  }

  /**
   * SavedTour updateMany
   */
  export type SavedTourUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SavedTours.
     */
    data: XOR<SavedTourUpdateManyMutationInput, SavedTourUncheckedUpdateManyInput>
    /**
     * Filter which SavedTours to update
     */
    where?: SavedTourWhereInput
    /**
     * Limit how many SavedTours to update.
     */
    limit?: number
  }

  /**
   * SavedTour updateManyAndReturn
   */
  export type SavedTourUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedTour
     */
    select?: SavedTourSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SavedTour
     */
    omit?: SavedTourOmit<ExtArgs> | null
    /**
     * The data used to update SavedTours.
     */
    data: XOR<SavedTourUpdateManyMutationInput, SavedTourUncheckedUpdateManyInput>
    /**
     * Filter which SavedTours to update
     */
    where?: SavedTourWhereInput
    /**
     * Limit how many SavedTours to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedTourIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SavedTour upsert
   */
  export type SavedTourUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedTour
     */
    select?: SavedTourSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedTour
     */
    omit?: SavedTourOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedTourInclude<ExtArgs> | null
    /**
     * The filter to search for the SavedTour to update in case it exists.
     */
    where: SavedTourWhereUniqueInput
    /**
     * In case the SavedTour found by the `where` argument doesn't exist, create a new SavedTour with this data.
     */
    create: XOR<SavedTourCreateInput, SavedTourUncheckedCreateInput>
    /**
     * In case the SavedTour was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SavedTourUpdateInput, SavedTourUncheckedUpdateInput>
  }

  /**
   * SavedTour delete
   */
  export type SavedTourDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedTour
     */
    select?: SavedTourSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedTour
     */
    omit?: SavedTourOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedTourInclude<ExtArgs> | null
    /**
     * Filter which SavedTour to delete.
     */
    where: SavedTourWhereUniqueInput
  }

  /**
   * SavedTour deleteMany
   */
  export type SavedTourDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SavedTours to delete
     */
    where?: SavedTourWhereInput
    /**
     * Limit how many SavedTours to delete.
     */
    limit?: number
  }

  /**
   * SavedTour without action
   */
  export type SavedTourDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SavedTour
     */
    select?: SavedTourSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SavedTour
     */
    omit?: SavedTourOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SavedTourInclude<ExtArgs> | null
  }


  /**
   * Model AssistantConversation
   */

  export type AggregateAssistantConversation = {
    _count: AssistantConversationCountAggregateOutputType | null
    _min: AssistantConversationMinAggregateOutputType | null
    _max: AssistantConversationMaxAggregateOutputType | null
  }

  export type AssistantConversationMinAggregateOutputType = {
    id: string | null
    userId: string | null
    title: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AssistantConversationMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    title: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AssistantConversationCountAggregateOutputType = {
    id: number
    userId: number
    title: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type AssistantConversationMinAggregateInputType = {
    id?: true
    userId?: true
    title?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AssistantConversationMaxAggregateInputType = {
    id?: true
    userId?: true
    title?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AssistantConversationCountAggregateInputType = {
    id?: true
    userId?: true
    title?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type AssistantConversationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AssistantConversation to aggregate.
     */
    where?: AssistantConversationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AssistantConversations to fetch.
     */
    orderBy?: AssistantConversationOrderByWithRelationInput | AssistantConversationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AssistantConversationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AssistantConversations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AssistantConversations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AssistantConversations
    **/
    _count?: true | AssistantConversationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AssistantConversationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AssistantConversationMaxAggregateInputType
  }

  export type GetAssistantConversationAggregateType<T extends AssistantConversationAggregateArgs> = {
        [P in keyof T & keyof AggregateAssistantConversation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAssistantConversation[P]>
      : GetScalarType<T[P], AggregateAssistantConversation[P]>
  }




  export type AssistantConversationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AssistantConversationWhereInput
    orderBy?: AssistantConversationOrderByWithAggregationInput | AssistantConversationOrderByWithAggregationInput[]
    by: AssistantConversationScalarFieldEnum[] | AssistantConversationScalarFieldEnum
    having?: AssistantConversationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AssistantConversationCountAggregateInputType | true
    _min?: AssistantConversationMinAggregateInputType
    _max?: AssistantConversationMaxAggregateInputType
  }

  export type AssistantConversationGroupByOutputType = {
    id: string
    userId: string
    title: string | null
    createdAt: Date
    updatedAt: Date
    _count: AssistantConversationCountAggregateOutputType | null
    _min: AssistantConversationMinAggregateOutputType | null
    _max: AssistantConversationMaxAggregateOutputType | null
  }

  type GetAssistantConversationGroupByPayload<T extends AssistantConversationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AssistantConversationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AssistantConversationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AssistantConversationGroupByOutputType[P]>
            : GetScalarType<T[P], AssistantConversationGroupByOutputType[P]>
        }
      >
    >


  export type AssistantConversationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    title?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    messages?: boolean | AssistantConversation$messagesArgs<ExtArgs>
    _count?: boolean | AssistantConversationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["assistantConversation"]>

  export type AssistantConversationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    title?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["assistantConversation"]>

  export type AssistantConversationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    title?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["assistantConversation"]>

  export type AssistantConversationSelectScalar = {
    id?: boolean
    userId?: boolean
    title?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type AssistantConversationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "title" | "createdAt" | "updatedAt", ExtArgs["result"]["assistantConversation"]>
  export type AssistantConversationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    messages?: boolean | AssistantConversation$messagesArgs<ExtArgs>
    _count?: boolean | AssistantConversationCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AssistantConversationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type AssistantConversationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $AssistantConversationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AssistantConversation"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      messages: Prisma.$AssistantMessagePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      title: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["assistantConversation"]>
    composites: {}
  }

  type AssistantConversationGetPayload<S extends boolean | null | undefined | AssistantConversationDefaultArgs> = $Result.GetResult<Prisma.$AssistantConversationPayload, S>

  type AssistantConversationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AssistantConversationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AssistantConversationCountAggregateInputType | true
    }

  export interface AssistantConversationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AssistantConversation'], meta: { name: 'AssistantConversation' } }
    /**
     * Find zero or one AssistantConversation that matches the filter.
     * @param {AssistantConversationFindUniqueArgs} args - Arguments to find a AssistantConversation
     * @example
     * // Get one AssistantConversation
     * const assistantConversation = await prisma.assistantConversation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AssistantConversationFindUniqueArgs>(args: SelectSubset<T, AssistantConversationFindUniqueArgs<ExtArgs>>): Prisma__AssistantConversationClient<$Result.GetResult<Prisma.$AssistantConversationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AssistantConversation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AssistantConversationFindUniqueOrThrowArgs} args - Arguments to find a AssistantConversation
     * @example
     * // Get one AssistantConversation
     * const assistantConversation = await prisma.assistantConversation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AssistantConversationFindUniqueOrThrowArgs>(args: SelectSubset<T, AssistantConversationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AssistantConversationClient<$Result.GetResult<Prisma.$AssistantConversationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AssistantConversation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssistantConversationFindFirstArgs} args - Arguments to find a AssistantConversation
     * @example
     * // Get one AssistantConversation
     * const assistantConversation = await prisma.assistantConversation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AssistantConversationFindFirstArgs>(args?: SelectSubset<T, AssistantConversationFindFirstArgs<ExtArgs>>): Prisma__AssistantConversationClient<$Result.GetResult<Prisma.$AssistantConversationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AssistantConversation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssistantConversationFindFirstOrThrowArgs} args - Arguments to find a AssistantConversation
     * @example
     * // Get one AssistantConversation
     * const assistantConversation = await prisma.assistantConversation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AssistantConversationFindFirstOrThrowArgs>(args?: SelectSubset<T, AssistantConversationFindFirstOrThrowArgs<ExtArgs>>): Prisma__AssistantConversationClient<$Result.GetResult<Prisma.$AssistantConversationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AssistantConversations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssistantConversationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AssistantConversations
     * const assistantConversations = await prisma.assistantConversation.findMany()
     * 
     * // Get first 10 AssistantConversations
     * const assistantConversations = await prisma.assistantConversation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const assistantConversationWithIdOnly = await prisma.assistantConversation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AssistantConversationFindManyArgs>(args?: SelectSubset<T, AssistantConversationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssistantConversationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AssistantConversation.
     * @param {AssistantConversationCreateArgs} args - Arguments to create a AssistantConversation.
     * @example
     * // Create one AssistantConversation
     * const AssistantConversation = await prisma.assistantConversation.create({
     *   data: {
     *     // ... data to create a AssistantConversation
     *   }
     * })
     * 
     */
    create<T extends AssistantConversationCreateArgs>(args: SelectSubset<T, AssistantConversationCreateArgs<ExtArgs>>): Prisma__AssistantConversationClient<$Result.GetResult<Prisma.$AssistantConversationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AssistantConversations.
     * @param {AssistantConversationCreateManyArgs} args - Arguments to create many AssistantConversations.
     * @example
     * // Create many AssistantConversations
     * const assistantConversation = await prisma.assistantConversation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AssistantConversationCreateManyArgs>(args?: SelectSubset<T, AssistantConversationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AssistantConversations and returns the data saved in the database.
     * @param {AssistantConversationCreateManyAndReturnArgs} args - Arguments to create many AssistantConversations.
     * @example
     * // Create many AssistantConversations
     * const assistantConversation = await prisma.assistantConversation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AssistantConversations and only return the `id`
     * const assistantConversationWithIdOnly = await prisma.assistantConversation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AssistantConversationCreateManyAndReturnArgs>(args?: SelectSubset<T, AssistantConversationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssistantConversationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AssistantConversation.
     * @param {AssistantConversationDeleteArgs} args - Arguments to delete one AssistantConversation.
     * @example
     * // Delete one AssistantConversation
     * const AssistantConversation = await prisma.assistantConversation.delete({
     *   where: {
     *     // ... filter to delete one AssistantConversation
     *   }
     * })
     * 
     */
    delete<T extends AssistantConversationDeleteArgs>(args: SelectSubset<T, AssistantConversationDeleteArgs<ExtArgs>>): Prisma__AssistantConversationClient<$Result.GetResult<Prisma.$AssistantConversationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AssistantConversation.
     * @param {AssistantConversationUpdateArgs} args - Arguments to update one AssistantConversation.
     * @example
     * // Update one AssistantConversation
     * const assistantConversation = await prisma.assistantConversation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AssistantConversationUpdateArgs>(args: SelectSubset<T, AssistantConversationUpdateArgs<ExtArgs>>): Prisma__AssistantConversationClient<$Result.GetResult<Prisma.$AssistantConversationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AssistantConversations.
     * @param {AssistantConversationDeleteManyArgs} args - Arguments to filter AssistantConversations to delete.
     * @example
     * // Delete a few AssistantConversations
     * const { count } = await prisma.assistantConversation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AssistantConversationDeleteManyArgs>(args?: SelectSubset<T, AssistantConversationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AssistantConversations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssistantConversationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AssistantConversations
     * const assistantConversation = await prisma.assistantConversation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AssistantConversationUpdateManyArgs>(args: SelectSubset<T, AssistantConversationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AssistantConversations and returns the data updated in the database.
     * @param {AssistantConversationUpdateManyAndReturnArgs} args - Arguments to update many AssistantConversations.
     * @example
     * // Update many AssistantConversations
     * const assistantConversation = await prisma.assistantConversation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AssistantConversations and only return the `id`
     * const assistantConversationWithIdOnly = await prisma.assistantConversation.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AssistantConversationUpdateManyAndReturnArgs>(args: SelectSubset<T, AssistantConversationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssistantConversationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AssistantConversation.
     * @param {AssistantConversationUpsertArgs} args - Arguments to update or create a AssistantConversation.
     * @example
     * // Update or create a AssistantConversation
     * const assistantConversation = await prisma.assistantConversation.upsert({
     *   create: {
     *     // ... data to create a AssistantConversation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AssistantConversation we want to update
     *   }
     * })
     */
    upsert<T extends AssistantConversationUpsertArgs>(args: SelectSubset<T, AssistantConversationUpsertArgs<ExtArgs>>): Prisma__AssistantConversationClient<$Result.GetResult<Prisma.$AssistantConversationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AssistantConversations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssistantConversationCountArgs} args - Arguments to filter AssistantConversations to count.
     * @example
     * // Count the number of AssistantConversations
     * const count = await prisma.assistantConversation.count({
     *   where: {
     *     // ... the filter for the AssistantConversations we want to count
     *   }
     * })
    **/
    count<T extends AssistantConversationCountArgs>(
      args?: Subset<T, AssistantConversationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AssistantConversationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AssistantConversation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssistantConversationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AssistantConversationAggregateArgs>(args: Subset<T, AssistantConversationAggregateArgs>): Prisma.PrismaPromise<GetAssistantConversationAggregateType<T>>

    /**
     * Group by AssistantConversation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssistantConversationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AssistantConversationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AssistantConversationGroupByArgs['orderBy'] }
        : { orderBy?: AssistantConversationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AssistantConversationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAssistantConversationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AssistantConversation model
   */
  readonly fields: AssistantConversationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AssistantConversation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AssistantConversationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    messages<T extends AssistantConversation$messagesArgs<ExtArgs> = {}>(args?: Subset<T, AssistantConversation$messagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssistantMessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AssistantConversation model
   */
  interface AssistantConversationFieldRefs {
    readonly id: FieldRef<"AssistantConversation", 'String'>
    readonly userId: FieldRef<"AssistantConversation", 'String'>
    readonly title: FieldRef<"AssistantConversation", 'String'>
    readonly createdAt: FieldRef<"AssistantConversation", 'DateTime'>
    readonly updatedAt: FieldRef<"AssistantConversation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AssistantConversation findUnique
   */
  export type AssistantConversationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantConversation
     */
    select?: AssistantConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantConversation
     */
    omit?: AssistantConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantConversationInclude<ExtArgs> | null
    /**
     * Filter, which AssistantConversation to fetch.
     */
    where: AssistantConversationWhereUniqueInput
  }

  /**
   * AssistantConversation findUniqueOrThrow
   */
  export type AssistantConversationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantConversation
     */
    select?: AssistantConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantConversation
     */
    omit?: AssistantConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantConversationInclude<ExtArgs> | null
    /**
     * Filter, which AssistantConversation to fetch.
     */
    where: AssistantConversationWhereUniqueInput
  }

  /**
   * AssistantConversation findFirst
   */
  export type AssistantConversationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantConversation
     */
    select?: AssistantConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantConversation
     */
    omit?: AssistantConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantConversationInclude<ExtArgs> | null
    /**
     * Filter, which AssistantConversation to fetch.
     */
    where?: AssistantConversationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AssistantConversations to fetch.
     */
    orderBy?: AssistantConversationOrderByWithRelationInput | AssistantConversationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AssistantConversations.
     */
    cursor?: AssistantConversationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AssistantConversations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AssistantConversations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AssistantConversations.
     */
    distinct?: AssistantConversationScalarFieldEnum | AssistantConversationScalarFieldEnum[]
  }

  /**
   * AssistantConversation findFirstOrThrow
   */
  export type AssistantConversationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantConversation
     */
    select?: AssistantConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantConversation
     */
    omit?: AssistantConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantConversationInclude<ExtArgs> | null
    /**
     * Filter, which AssistantConversation to fetch.
     */
    where?: AssistantConversationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AssistantConversations to fetch.
     */
    orderBy?: AssistantConversationOrderByWithRelationInput | AssistantConversationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AssistantConversations.
     */
    cursor?: AssistantConversationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AssistantConversations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AssistantConversations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AssistantConversations.
     */
    distinct?: AssistantConversationScalarFieldEnum | AssistantConversationScalarFieldEnum[]
  }

  /**
   * AssistantConversation findMany
   */
  export type AssistantConversationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantConversation
     */
    select?: AssistantConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantConversation
     */
    omit?: AssistantConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantConversationInclude<ExtArgs> | null
    /**
     * Filter, which AssistantConversations to fetch.
     */
    where?: AssistantConversationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AssistantConversations to fetch.
     */
    orderBy?: AssistantConversationOrderByWithRelationInput | AssistantConversationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AssistantConversations.
     */
    cursor?: AssistantConversationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AssistantConversations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AssistantConversations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AssistantConversations.
     */
    distinct?: AssistantConversationScalarFieldEnum | AssistantConversationScalarFieldEnum[]
  }

  /**
   * AssistantConversation create
   */
  export type AssistantConversationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantConversation
     */
    select?: AssistantConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantConversation
     */
    omit?: AssistantConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantConversationInclude<ExtArgs> | null
    /**
     * The data needed to create a AssistantConversation.
     */
    data: XOR<AssistantConversationCreateInput, AssistantConversationUncheckedCreateInput>
  }

  /**
   * AssistantConversation createMany
   */
  export type AssistantConversationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AssistantConversations.
     */
    data: AssistantConversationCreateManyInput | AssistantConversationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AssistantConversation createManyAndReturn
   */
  export type AssistantConversationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantConversation
     */
    select?: AssistantConversationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantConversation
     */
    omit?: AssistantConversationOmit<ExtArgs> | null
    /**
     * The data used to create many AssistantConversations.
     */
    data: AssistantConversationCreateManyInput | AssistantConversationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantConversationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AssistantConversation update
   */
  export type AssistantConversationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantConversation
     */
    select?: AssistantConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantConversation
     */
    omit?: AssistantConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantConversationInclude<ExtArgs> | null
    /**
     * The data needed to update a AssistantConversation.
     */
    data: XOR<AssistantConversationUpdateInput, AssistantConversationUncheckedUpdateInput>
    /**
     * Choose, which AssistantConversation to update.
     */
    where: AssistantConversationWhereUniqueInput
  }

  /**
   * AssistantConversation updateMany
   */
  export type AssistantConversationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AssistantConversations.
     */
    data: XOR<AssistantConversationUpdateManyMutationInput, AssistantConversationUncheckedUpdateManyInput>
    /**
     * Filter which AssistantConversations to update
     */
    where?: AssistantConversationWhereInput
    /**
     * Limit how many AssistantConversations to update.
     */
    limit?: number
  }

  /**
   * AssistantConversation updateManyAndReturn
   */
  export type AssistantConversationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantConversation
     */
    select?: AssistantConversationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantConversation
     */
    omit?: AssistantConversationOmit<ExtArgs> | null
    /**
     * The data used to update AssistantConversations.
     */
    data: XOR<AssistantConversationUpdateManyMutationInput, AssistantConversationUncheckedUpdateManyInput>
    /**
     * Filter which AssistantConversations to update
     */
    where?: AssistantConversationWhereInput
    /**
     * Limit how many AssistantConversations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantConversationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * AssistantConversation upsert
   */
  export type AssistantConversationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantConversation
     */
    select?: AssistantConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantConversation
     */
    omit?: AssistantConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantConversationInclude<ExtArgs> | null
    /**
     * The filter to search for the AssistantConversation to update in case it exists.
     */
    where: AssistantConversationWhereUniqueInput
    /**
     * In case the AssistantConversation found by the `where` argument doesn't exist, create a new AssistantConversation with this data.
     */
    create: XOR<AssistantConversationCreateInput, AssistantConversationUncheckedCreateInput>
    /**
     * In case the AssistantConversation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AssistantConversationUpdateInput, AssistantConversationUncheckedUpdateInput>
  }

  /**
   * AssistantConversation delete
   */
  export type AssistantConversationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantConversation
     */
    select?: AssistantConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantConversation
     */
    omit?: AssistantConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantConversationInclude<ExtArgs> | null
    /**
     * Filter which AssistantConversation to delete.
     */
    where: AssistantConversationWhereUniqueInput
  }

  /**
   * AssistantConversation deleteMany
   */
  export type AssistantConversationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AssistantConversations to delete
     */
    where?: AssistantConversationWhereInput
    /**
     * Limit how many AssistantConversations to delete.
     */
    limit?: number
  }

  /**
   * AssistantConversation.messages
   */
  export type AssistantConversation$messagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantMessage
     */
    select?: AssistantMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantMessage
     */
    omit?: AssistantMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantMessageInclude<ExtArgs> | null
    where?: AssistantMessageWhereInput
    orderBy?: AssistantMessageOrderByWithRelationInput | AssistantMessageOrderByWithRelationInput[]
    cursor?: AssistantMessageWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AssistantMessageScalarFieldEnum | AssistantMessageScalarFieldEnum[]
  }

  /**
   * AssistantConversation without action
   */
  export type AssistantConversationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantConversation
     */
    select?: AssistantConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantConversation
     */
    omit?: AssistantConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantConversationInclude<ExtArgs> | null
  }


  /**
   * Model AssistantMessage
   */

  export type AggregateAssistantMessage = {
    _count: AssistantMessageCountAggregateOutputType | null
    _min: AssistantMessageMinAggregateOutputType | null
    _max: AssistantMessageMaxAggregateOutputType | null
  }

  export type AssistantMessageMinAggregateOutputType = {
    id: string | null
    conversationId: string | null
    role: string | null
    content: string | null
    createdAt: Date | null
  }

  export type AssistantMessageMaxAggregateOutputType = {
    id: string | null
    conversationId: string | null
    role: string | null
    content: string | null
    createdAt: Date | null
  }

  export type AssistantMessageCountAggregateOutputType = {
    id: number
    conversationId: number
    role: number
    content: number
    createdAt: number
    _all: number
  }


  export type AssistantMessageMinAggregateInputType = {
    id?: true
    conversationId?: true
    role?: true
    content?: true
    createdAt?: true
  }

  export type AssistantMessageMaxAggregateInputType = {
    id?: true
    conversationId?: true
    role?: true
    content?: true
    createdAt?: true
  }

  export type AssistantMessageCountAggregateInputType = {
    id?: true
    conversationId?: true
    role?: true
    content?: true
    createdAt?: true
    _all?: true
  }

  export type AssistantMessageAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AssistantMessage to aggregate.
     */
    where?: AssistantMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AssistantMessages to fetch.
     */
    orderBy?: AssistantMessageOrderByWithRelationInput | AssistantMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AssistantMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AssistantMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AssistantMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AssistantMessages
    **/
    _count?: true | AssistantMessageCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AssistantMessageMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AssistantMessageMaxAggregateInputType
  }

  export type GetAssistantMessageAggregateType<T extends AssistantMessageAggregateArgs> = {
        [P in keyof T & keyof AggregateAssistantMessage]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAssistantMessage[P]>
      : GetScalarType<T[P], AggregateAssistantMessage[P]>
  }




  export type AssistantMessageGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AssistantMessageWhereInput
    orderBy?: AssistantMessageOrderByWithAggregationInput | AssistantMessageOrderByWithAggregationInput[]
    by: AssistantMessageScalarFieldEnum[] | AssistantMessageScalarFieldEnum
    having?: AssistantMessageScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AssistantMessageCountAggregateInputType | true
    _min?: AssistantMessageMinAggregateInputType
    _max?: AssistantMessageMaxAggregateInputType
  }

  export type AssistantMessageGroupByOutputType = {
    id: string
    conversationId: string
    role: string
    content: string
    createdAt: Date
    _count: AssistantMessageCountAggregateOutputType | null
    _min: AssistantMessageMinAggregateOutputType | null
    _max: AssistantMessageMaxAggregateOutputType | null
  }

  type GetAssistantMessageGroupByPayload<T extends AssistantMessageGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AssistantMessageGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AssistantMessageGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AssistantMessageGroupByOutputType[P]>
            : GetScalarType<T[P], AssistantMessageGroupByOutputType[P]>
        }
      >
    >


  export type AssistantMessageSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    conversationId?: boolean
    role?: boolean
    content?: boolean
    createdAt?: boolean
    conversation?: boolean | AssistantConversationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["assistantMessage"]>

  export type AssistantMessageSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    conversationId?: boolean
    role?: boolean
    content?: boolean
    createdAt?: boolean
    conversation?: boolean | AssistantConversationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["assistantMessage"]>

  export type AssistantMessageSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    conversationId?: boolean
    role?: boolean
    content?: boolean
    createdAt?: boolean
    conversation?: boolean | AssistantConversationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["assistantMessage"]>

  export type AssistantMessageSelectScalar = {
    id?: boolean
    conversationId?: boolean
    role?: boolean
    content?: boolean
    createdAt?: boolean
  }

  export type AssistantMessageOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "conversationId" | "role" | "content" | "createdAt", ExtArgs["result"]["assistantMessage"]>
  export type AssistantMessageInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    conversation?: boolean | AssistantConversationDefaultArgs<ExtArgs>
  }
  export type AssistantMessageIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    conversation?: boolean | AssistantConversationDefaultArgs<ExtArgs>
  }
  export type AssistantMessageIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    conversation?: boolean | AssistantConversationDefaultArgs<ExtArgs>
  }

  export type $AssistantMessagePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AssistantMessage"
    objects: {
      conversation: Prisma.$AssistantConversationPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      conversationId: string
      role: string
      content: string
      createdAt: Date
    }, ExtArgs["result"]["assistantMessage"]>
    composites: {}
  }

  type AssistantMessageGetPayload<S extends boolean | null | undefined | AssistantMessageDefaultArgs> = $Result.GetResult<Prisma.$AssistantMessagePayload, S>

  type AssistantMessageCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AssistantMessageFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AssistantMessageCountAggregateInputType | true
    }

  export interface AssistantMessageDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AssistantMessage'], meta: { name: 'AssistantMessage' } }
    /**
     * Find zero or one AssistantMessage that matches the filter.
     * @param {AssistantMessageFindUniqueArgs} args - Arguments to find a AssistantMessage
     * @example
     * // Get one AssistantMessage
     * const assistantMessage = await prisma.assistantMessage.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AssistantMessageFindUniqueArgs>(args: SelectSubset<T, AssistantMessageFindUniqueArgs<ExtArgs>>): Prisma__AssistantMessageClient<$Result.GetResult<Prisma.$AssistantMessagePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AssistantMessage that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AssistantMessageFindUniqueOrThrowArgs} args - Arguments to find a AssistantMessage
     * @example
     * // Get one AssistantMessage
     * const assistantMessage = await prisma.assistantMessage.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AssistantMessageFindUniqueOrThrowArgs>(args: SelectSubset<T, AssistantMessageFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AssistantMessageClient<$Result.GetResult<Prisma.$AssistantMessagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AssistantMessage that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssistantMessageFindFirstArgs} args - Arguments to find a AssistantMessage
     * @example
     * // Get one AssistantMessage
     * const assistantMessage = await prisma.assistantMessage.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AssistantMessageFindFirstArgs>(args?: SelectSubset<T, AssistantMessageFindFirstArgs<ExtArgs>>): Prisma__AssistantMessageClient<$Result.GetResult<Prisma.$AssistantMessagePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AssistantMessage that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssistantMessageFindFirstOrThrowArgs} args - Arguments to find a AssistantMessage
     * @example
     * // Get one AssistantMessage
     * const assistantMessage = await prisma.assistantMessage.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AssistantMessageFindFirstOrThrowArgs>(args?: SelectSubset<T, AssistantMessageFindFirstOrThrowArgs<ExtArgs>>): Prisma__AssistantMessageClient<$Result.GetResult<Prisma.$AssistantMessagePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AssistantMessages that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssistantMessageFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AssistantMessages
     * const assistantMessages = await prisma.assistantMessage.findMany()
     * 
     * // Get first 10 AssistantMessages
     * const assistantMessages = await prisma.assistantMessage.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const assistantMessageWithIdOnly = await prisma.assistantMessage.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AssistantMessageFindManyArgs>(args?: SelectSubset<T, AssistantMessageFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssistantMessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AssistantMessage.
     * @param {AssistantMessageCreateArgs} args - Arguments to create a AssistantMessage.
     * @example
     * // Create one AssistantMessage
     * const AssistantMessage = await prisma.assistantMessage.create({
     *   data: {
     *     // ... data to create a AssistantMessage
     *   }
     * })
     * 
     */
    create<T extends AssistantMessageCreateArgs>(args: SelectSubset<T, AssistantMessageCreateArgs<ExtArgs>>): Prisma__AssistantMessageClient<$Result.GetResult<Prisma.$AssistantMessagePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AssistantMessages.
     * @param {AssistantMessageCreateManyArgs} args - Arguments to create many AssistantMessages.
     * @example
     * // Create many AssistantMessages
     * const assistantMessage = await prisma.assistantMessage.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AssistantMessageCreateManyArgs>(args?: SelectSubset<T, AssistantMessageCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AssistantMessages and returns the data saved in the database.
     * @param {AssistantMessageCreateManyAndReturnArgs} args - Arguments to create many AssistantMessages.
     * @example
     * // Create many AssistantMessages
     * const assistantMessage = await prisma.assistantMessage.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AssistantMessages and only return the `id`
     * const assistantMessageWithIdOnly = await prisma.assistantMessage.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AssistantMessageCreateManyAndReturnArgs>(args?: SelectSubset<T, AssistantMessageCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssistantMessagePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AssistantMessage.
     * @param {AssistantMessageDeleteArgs} args - Arguments to delete one AssistantMessage.
     * @example
     * // Delete one AssistantMessage
     * const AssistantMessage = await prisma.assistantMessage.delete({
     *   where: {
     *     // ... filter to delete one AssistantMessage
     *   }
     * })
     * 
     */
    delete<T extends AssistantMessageDeleteArgs>(args: SelectSubset<T, AssistantMessageDeleteArgs<ExtArgs>>): Prisma__AssistantMessageClient<$Result.GetResult<Prisma.$AssistantMessagePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AssistantMessage.
     * @param {AssistantMessageUpdateArgs} args - Arguments to update one AssistantMessage.
     * @example
     * // Update one AssistantMessage
     * const assistantMessage = await prisma.assistantMessage.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AssistantMessageUpdateArgs>(args: SelectSubset<T, AssistantMessageUpdateArgs<ExtArgs>>): Prisma__AssistantMessageClient<$Result.GetResult<Prisma.$AssistantMessagePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AssistantMessages.
     * @param {AssistantMessageDeleteManyArgs} args - Arguments to filter AssistantMessages to delete.
     * @example
     * // Delete a few AssistantMessages
     * const { count } = await prisma.assistantMessage.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AssistantMessageDeleteManyArgs>(args?: SelectSubset<T, AssistantMessageDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AssistantMessages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssistantMessageUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AssistantMessages
     * const assistantMessage = await prisma.assistantMessage.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AssistantMessageUpdateManyArgs>(args: SelectSubset<T, AssistantMessageUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AssistantMessages and returns the data updated in the database.
     * @param {AssistantMessageUpdateManyAndReturnArgs} args - Arguments to update many AssistantMessages.
     * @example
     * // Update many AssistantMessages
     * const assistantMessage = await prisma.assistantMessage.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AssistantMessages and only return the `id`
     * const assistantMessageWithIdOnly = await prisma.assistantMessage.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AssistantMessageUpdateManyAndReturnArgs>(args: SelectSubset<T, AssistantMessageUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssistantMessagePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AssistantMessage.
     * @param {AssistantMessageUpsertArgs} args - Arguments to update or create a AssistantMessage.
     * @example
     * // Update or create a AssistantMessage
     * const assistantMessage = await prisma.assistantMessage.upsert({
     *   create: {
     *     // ... data to create a AssistantMessage
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AssistantMessage we want to update
     *   }
     * })
     */
    upsert<T extends AssistantMessageUpsertArgs>(args: SelectSubset<T, AssistantMessageUpsertArgs<ExtArgs>>): Prisma__AssistantMessageClient<$Result.GetResult<Prisma.$AssistantMessagePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AssistantMessages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssistantMessageCountArgs} args - Arguments to filter AssistantMessages to count.
     * @example
     * // Count the number of AssistantMessages
     * const count = await prisma.assistantMessage.count({
     *   where: {
     *     // ... the filter for the AssistantMessages we want to count
     *   }
     * })
    **/
    count<T extends AssistantMessageCountArgs>(
      args?: Subset<T, AssistantMessageCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AssistantMessageCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AssistantMessage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssistantMessageAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AssistantMessageAggregateArgs>(args: Subset<T, AssistantMessageAggregateArgs>): Prisma.PrismaPromise<GetAssistantMessageAggregateType<T>>

    /**
     * Group by AssistantMessage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssistantMessageGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AssistantMessageGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AssistantMessageGroupByArgs['orderBy'] }
        : { orderBy?: AssistantMessageGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AssistantMessageGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAssistantMessageGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AssistantMessage model
   */
  readonly fields: AssistantMessageFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AssistantMessage.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AssistantMessageClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    conversation<T extends AssistantConversationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AssistantConversationDefaultArgs<ExtArgs>>): Prisma__AssistantConversationClient<$Result.GetResult<Prisma.$AssistantConversationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AssistantMessage model
   */
  interface AssistantMessageFieldRefs {
    readonly id: FieldRef<"AssistantMessage", 'String'>
    readonly conversationId: FieldRef<"AssistantMessage", 'String'>
    readonly role: FieldRef<"AssistantMessage", 'String'>
    readonly content: FieldRef<"AssistantMessage", 'String'>
    readonly createdAt: FieldRef<"AssistantMessage", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AssistantMessage findUnique
   */
  export type AssistantMessageFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantMessage
     */
    select?: AssistantMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantMessage
     */
    omit?: AssistantMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantMessageInclude<ExtArgs> | null
    /**
     * Filter, which AssistantMessage to fetch.
     */
    where: AssistantMessageWhereUniqueInput
  }

  /**
   * AssistantMessage findUniqueOrThrow
   */
  export type AssistantMessageFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantMessage
     */
    select?: AssistantMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantMessage
     */
    omit?: AssistantMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantMessageInclude<ExtArgs> | null
    /**
     * Filter, which AssistantMessage to fetch.
     */
    where: AssistantMessageWhereUniqueInput
  }

  /**
   * AssistantMessage findFirst
   */
  export type AssistantMessageFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantMessage
     */
    select?: AssistantMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantMessage
     */
    omit?: AssistantMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantMessageInclude<ExtArgs> | null
    /**
     * Filter, which AssistantMessage to fetch.
     */
    where?: AssistantMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AssistantMessages to fetch.
     */
    orderBy?: AssistantMessageOrderByWithRelationInput | AssistantMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AssistantMessages.
     */
    cursor?: AssistantMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AssistantMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AssistantMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AssistantMessages.
     */
    distinct?: AssistantMessageScalarFieldEnum | AssistantMessageScalarFieldEnum[]
  }

  /**
   * AssistantMessage findFirstOrThrow
   */
  export type AssistantMessageFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantMessage
     */
    select?: AssistantMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantMessage
     */
    omit?: AssistantMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantMessageInclude<ExtArgs> | null
    /**
     * Filter, which AssistantMessage to fetch.
     */
    where?: AssistantMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AssistantMessages to fetch.
     */
    orderBy?: AssistantMessageOrderByWithRelationInput | AssistantMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AssistantMessages.
     */
    cursor?: AssistantMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AssistantMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AssistantMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AssistantMessages.
     */
    distinct?: AssistantMessageScalarFieldEnum | AssistantMessageScalarFieldEnum[]
  }

  /**
   * AssistantMessage findMany
   */
  export type AssistantMessageFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantMessage
     */
    select?: AssistantMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantMessage
     */
    omit?: AssistantMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantMessageInclude<ExtArgs> | null
    /**
     * Filter, which AssistantMessages to fetch.
     */
    where?: AssistantMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AssistantMessages to fetch.
     */
    orderBy?: AssistantMessageOrderByWithRelationInput | AssistantMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AssistantMessages.
     */
    cursor?: AssistantMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AssistantMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AssistantMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AssistantMessages.
     */
    distinct?: AssistantMessageScalarFieldEnum | AssistantMessageScalarFieldEnum[]
  }

  /**
   * AssistantMessage create
   */
  export type AssistantMessageCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantMessage
     */
    select?: AssistantMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantMessage
     */
    omit?: AssistantMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantMessageInclude<ExtArgs> | null
    /**
     * The data needed to create a AssistantMessage.
     */
    data: XOR<AssistantMessageCreateInput, AssistantMessageUncheckedCreateInput>
  }

  /**
   * AssistantMessage createMany
   */
  export type AssistantMessageCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AssistantMessages.
     */
    data: AssistantMessageCreateManyInput | AssistantMessageCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AssistantMessage createManyAndReturn
   */
  export type AssistantMessageCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantMessage
     */
    select?: AssistantMessageSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantMessage
     */
    omit?: AssistantMessageOmit<ExtArgs> | null
    /**
     * The data used to create many AssistantMessages.
     */
    data: AssistantMessageCreateManyInput | AssistantMessageCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantMessageIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AssistantMessage update
   */
  export type AssistantMessageUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantMessage
     */
    select?: AssistantMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantMessage
     */
    omit?: AssistantMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantMessageInclude<ExtArgs> | null
    /**
     * The data needed to update a AssistantMessage.
     */
    data: XOR<AssistantMessageUpdateInput, AssistantMessageUncheckedUpdateInput>
    /**
     * Choose, which AssistantMessage to update.
     */
    where: AssistantMessageWhereUniqueInput
  }

  /**
   * AssistantMessage updateMany
   */
  export type AssistantMessageUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AssistantMessages.
     */
    data: XOR<AssistantMessageUpdateManyMutationInput, AssistantMessageUncheckedUpdateManyInput>
    /**
     * Filter which AssistantMessages to update
     */
    where?: AssistantMessageWhereInput
    /**
     * Limit how many AssistantMessages to update.
     */
    limit?: number
  }

  /**
   * AssistantMessage updateManyAndReturn
   */
  export type AssistantMessageUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantMessage
     */
    select?: AssistantMessageSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantMessage
     */
    omit?: AssistantMessageOmit<ExtArgs> | null
    /**
     * The data used to update AssistantMessages.
     */
    data: XOR<AssistantMessageUpdateManyMutationInput, AssistantMessageUncheckedUpdateManyInput>
    /**
     * Filter which AssistantMessages to update
     */
    where?: AssistantMessageWhereInput
    /**
     * Limit how many AssistantMessages to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantMessageIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * AssistantMessage upsert
   */
  export type AssistantMessageUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantMessage
     */
    select?: AssistantMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantMessage
     */
    omit?: AssistantMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantMessageInclude<ExtArgs> | null
    /**
     * The filter to search for the AssistantMessage to update in case it exists.
     */
    where: AssistantMessageWhereUniqueInput
    /**
     * In case the AssistantMessage found by the `where` argument doesn't exist, create a new AssistantMessage with this data.
     */
    create: XOR<AssistantMessageCreateInput, AssistantMessageUncheckedCreateInput>
    /**
     * In case the AssistantMessage was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AssistantMessageUpdateInput, AssistantMessageUncheckedUpdateInput>
  }

  /**
   * AssistantMessage delete
   */
  export type AssistantMessageDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantMessage
     */
    select?: AssistantMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantMessage
     */
    omit?: AssistantMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantMessageInclude<ExtArgs> | null
    /**
     * Filter which AssistantMessage to delete.
     */
    where: AssistantMessageWhereUniqueInput
  }

  /**
   * AssistantMessage deleteMany
   */
  export type AssistantMessageDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AssistantMessages to delete
     */
    where?: AssistantMessageWhereInput
    /**
     * Limit how many AssistantMessages to delete.
     */
    limit?: number
  }

  /**
   * AssistantMessage without action
   */
  export type AssistantMessageDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssistantMessage
     */
    select?: AssistantMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AssistantMessage
     */
    omit?: AssistantMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssistantMessageInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const ArtistScalarFieldEnum: {
    id: 'id',
    name: 'name',
    birthYear: 'birthYear',
    deathYear: 'deathYear',
    nationality: 'nationality',
    biography: 'biography',
    portraitImageUrl: 'portraitImageUrl'
  };

  export type ArtistScalarFieldEnum = (typeof ArtistScalarFieldEnum)[keyof typeof ArtistScalarFieldEnum]


  export const ArtworkScalarFieldEnum: {
    id: 'id',
    title: 'title',
    imageUrl: 'imageUrl',
    artistId: 'artistId',
    roomId: 'roomId',
    collectionId: 'collectionId',
    year: 'year',
    medium: 'medium',
    dimensions: 'dimensions',
    description: 'description',
    audioUrl: 'audioUrl',
    qrCode: 'qrCode'
  };

  export type ArtworkScalarFieldEnum = (typeof ArtworkScalarFieldEnum)[keyof typeof ArtworkScalarFieldEnum]


  export const MuseumRoomScalarFieldEnum: {
    id: 'id',
    roomNumber: 'roomNumber',
    title: 'title',
    building: 'building',
    floor: 'floor',
    description: 'description',
    mapX: 'mapX',
    mapY: 'mapY',
    mapWidth: 'mapWidth',
    mapHeight: 'mapHeight'
  };

  export type MuseumRoomScalarFieldEnum = (typeof MuseumRoomScalarFieldEnum)[keyof typeof MuseumRoomScalarFieldEnum]


  export const MuseumCollectionScalarFieldEnum: {
    id: 'id',
    title: 'title',
    description: 'description',
    coverImageUrl: 'coverImageUrl'
  };

  export type MuseumCollectionScalarFieldEnum = (typeof MuseumCollectionScalarFieldEnum)[keyof typeof MuseumCollectionScalarFieldEnum]


  export const TourScalarFieldEnum: {
    id: 'id',
    title: 'title',
    description: 'description',
    coverImageUrl: 'coverImageUrl',
    durationMinutes: 'durationMinutes',
    difficulty: 'difficulty'
  };

  export type TourScalarFieldEnum = (typeof TourScalarFieldEnum)[keyof typeof TourScalarFieldEnum]


  export const TourArtworkScalarFieldEnum: {
    tourId: 'tourId',
    artworkId: 'artworkId',
    order: 'order'
  };

  export type TourArtworkScalarFieldEnum = (typeof TourArtworkScalarFieldEnum)[keyof typeof TourArtworkScalarFieldEnum]


  export const UserScalarFieldEnum: {
    id: 'id',
    firebaseUid: 'firebaseUid',
    displayName: 'displayName',
    email: 'email',
    avatarUrl: 'avatarUrl',
    level: 'level',
    score: 'score',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const SavedArtworkScalarFieldEnum: {
    userId: 'userId',
    artworkId: 'artworkId',
    createdAt: 'createdAt'
  };

  export type SavedArtworkScalarFieldEnum = (typeof SavedArtworkScalarFieldEnum)[keyof typeof SavedArtworkScalarFieldEnum]


  export const SavedTourScalarFieldEnum: {
    userId: 'userId',
    tourId: 'tourId',
    createdAt: 'createdAt'
  };

  export type SavedTourScalarFieldEnum = (typeof SavedTourScalarFieldEnum)[keyof typeof SavedTourScalarFieldEnum]


  export const AssistantConversationScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    title: 'title',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type AssistantConversationScalarFieldEnum = (typeof AssistantConversationScalarFieldEnum)[keyof typeof AssistantConversationScalarFieldEnum]


  export const AssistantMessageScalarFieldEnum: {
    id: 'id',
    conversationId: 'conversationId',
    role: 'role',
    content: 'content',
    createdAt: 'createdAt'
  };

  export type AssistantMessageScalarFieldEnum = (typeof AssistantMessageScalarFieldEnum)[keyof typeof AssistantMessageScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    
  /**
   * Deep Input Types
   */


  export type ArtistWhereInput = {
    AND?: ArtistWhereInput | ArtistWhereInput[]
    OR?: ArtistWhereInput[]
    NOT?: ArtistWhereInput | ArtistWhereInput[]
    id?: StringFilter<"Artist"> | string
    name?: StringFilter<"Artist"> | string
    birthYear?: IntNullableFilter<"Artist"> | number | null
    deathYear?: IntNullableFilter<"Artist"> | number | null
    nationality?: StringNullableFilter<"Artist"> | string | null
    biography?: StringNullableFilter<"Artist"> | string | null
    portraitImageUrl?: StringNullableFilter<"Artist"> | string | null
    artworks?: ArtworkListRelationFilter
  }

  export type ArtistOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    birthYear?: SortOrderInput | SortOrder
    deathYear?: SortOrderInput | SortOrder
    nationality?: SortOrderInput | SortOrder
    biography?: SortOrderInput | SortOrder
    portraitImageUrl?: SortOrderInput | SortOrder
    artworks?: ArtworkOrderByRelationAggregateInput
  }

  export type ArtistWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ArtistWhereInput | ArtistWhereInput[]
    OR?: ArtistWhereInput[]
    NOT?: ArtistWhereInput | ArtistWhereInput[]
    name?: StringFilter<"Artist"> | string
    birthYear?: IntNullableFilter<"Artist"> | number | null
    deathYear?: IntNullableFilter<"Artist"> | number | null
    nationality?: StringNullableFilter<"Artist"> | string | null
    biography?: StringNullableFilter<"Artist"> | string | null
    portraitImageUrl?: StringNullableFilter<"Artist"> | string | null
    artworks?: ArtworkListRelationFilter
  }, "id">

  export type ArtistOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    birthYear?: SortOrderInput | SortOrder
    deathYear?: SortOrderInput | SortOrder
    nationality?: SortOrderInput | SortOrder
    biography?: SortOrderInput | SortOrder
    portraitImageUrl?: SortOrderInput | SortOrder
    _count?: ArtistCountOrderByAggregateInput
    _avg?: ArtistAvgOrderByAggregateInput
    _max?: ArtistMaxOrderByAggregateInput
    _min?: ArtistMinOrderByAggregateInput
    _sum?: ArtistSumOrderByAggregateInput
  }

  export type ArtistScalarWhereWithAggregatesInput = {
    AND?: ArtistScalarWhereWithAggregatesInput | ArtistScalarWhereWithAggregatesInput[]
    OR?: ArtistScalarWhereWithAggregatesInput[]
    NOT?: ArtistScalarWhereWithAggregatesInput | ArtistScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Artist"> | string
    name?: StringWithAggregatesFilter<"Artist"> | string
    birthYear?: IntNullableWithAggregatesFilter<"Artist"> | number | null
    deathYear?: IntNullableWithAggregatesFilter<"Artist"> | number | null
    nationality?: StringNullableWithAggregatesFilter<"Artist"> | string | null
    biography?: StringNullableWithAggregatesFilter<"Artist"> | string | null
    portraitImageUrl?: StringNullableWithAggregatesFilter<"Artist"> | string | null
  }

  export type ArtworkWhereInput = {
    AND?: ArtworkWhereInput | ArtworkWhereInput[]
    OR?: ArtworkWhereInput[]
    NOT?: ArtworkWhereInput | ArtworkWhereInput[]
    id?: StringFilter<"Artwork"> | string
    title?: StringFilter<"Artwork"> | string
    imageUrl?: StringNullableFilter<"Artwork"> | string | null
    artistId?: StringNullableFilter<"Artwork"> | string | null
    roomId?: StringNullableFilter<"Artwork"> | string | null
    collectionId?: StringNullableFilter<"Artwork"> | string | null
    year?: StringNullableFilter<"Artwork"> | string | null
    medium?: StringNullableFilter<"Artwork"> | string | null
    dimensions?: StringNullableFilter<"Artwork"> | string | null
    description?: StringNullableFilter<"Artwork"> | string | null
    audioUrl?: StringNullableFilter<"Artwork"> | string | null
    qrCode?: StringNullableFilter<"Artwork"> | string | null
    artist?: XOR<ArtistNullableScalarRelationFilter, ArtistWhereInput> | null
    room?: XOR<MuseumRoomNullableScalarRelationFilter, MuseumRoomWhereInput> | null
    collection?: XOR<MuseumCollectionNullableScalarRelationFilter, MuseumCollectionWhereInput> | null
    tours?: TourArtworkListRelationFilter
    savedBy?: SavedArtworkListRelationFilter
  }

  export type ArtworkOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    imageUrl?: SortOrderInput | SortOrder
    artistId?: SortOrderInput | SortOrder
    roomId?: SortOrderInput | SortOrder
    collectionId?: SortOrderInput | SortOrder
    year?: SortOrderInput | SortOrder
    medium?: SortOrderInput | SortOrder
    dimensions?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    audioUrl?: SortOrderInput | SortOrder
    qrCode?: SortOrderInput | SortOrder
    artist?: ArtistOrderByWithRelationInput
    room?: MuseumRoomOrderByWithRelationInput
    collection?: MuseumCollectionOrderByWithRelationInput
    tours?: TourArtworkOrderByRelationAggregateInput
    savedBy?: SavedArtworkOrderByRelationAggregateInput
  }

  export type ArtworkWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    qrCode?: string
    AND?: ArtworkWhereInput | ArtworkWhereInput[]
    OR?: ArtworkWhereInput[]
    NOT?: ArtworkWhereInput | ArtworkWhereInput[]
    title?: StringFilter<"Artwork"> | string
    imageUrl?: StringNullableFilter<"Artwork"> | string | null
    artistId?: StringNullableFilter<"Artwork"> | string | null
    roomId?: StringNullableFilter<"Artwork"> | string | null
    collectionId?: StringNullableFilter<"Artwork"> | string | null
    year?: StringNullableFilter<"Artwork"> | string | null
    medium?: StringNullableFilter<"Artwork"> | string | null
    dimensions?: StringNullableFilter<"Artwork"> | string | null
    description?: StringNullableFilter<"Artwork"> | string | null
    audioUrl?: StringNullableFilter<"Artwork"> | string | null
    artist?: XOR<ArtistNullableScalarRelationFilter, ArtistWhereInput> | null
    room?: XOR<MuseumRoomNullableScalarRelationFilter, MuseumRoomWhereInput> | null
    collection?: XOR<MuseumCollectionNullableScalarRelationFilter, MuseumCollectionWhereInput> | null
    tours?: TourArtworkListRelationFilter
    savedBy?: SavedArtworkListRelationFilter
  }, "id" | "qrCode">

  export type ArtworkOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    imageUrl?: SortOrderInput | SortOrder
    artistId?: SortOrderInput | SortOrder
    roomId?: SortOrderInput | SortOrder
    collectionId?: SortOrderInput | SortOrder
    year?: SortOrderInput | SortOrder
    medium?: SortOrderInput | SortOrder
    dimensions?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    audioUrl?: SortOrderInput | SortOrder
    qrCode?: SortOrderInput | SortOrder
    _count?: ArtworkCountOrderByAggregateInput
    _max?: ArtworkMaxOrderByAggregateInput
    _min?: ArtworkMinOrderByAggregateInput
  }

  export type ArtworkScalarWhereWithAggregatesInput = {
    AND?: ArtworkScalarWhereWithAggregatesInput | ArtworkScalarWhereWithAggregatesInput[]
    OR?: ArtworkScalarWhereWithAggregatesInput[]
    NOT?: ArtworkScalarWhereWithAggregatesInput | ArtworkScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Artwork"> | string
    title?: StringWithAggregatesFilter<"Artwork"> | string
    imageUrl?: StringNullableWithAggregatesFilter<"Artwork"> | string | null
    artistId?: StringNullableWithAggregatesFilter<"Artwork"> | string | null
    roomId?: StringNullableWithAggregatesFilter<"Artwork"> | string | null
    collectionId?: StringNullableWithAggregatesFilter<"Artwork"> | string | null
    year?: StringNullableWithAggregatesFilter<"Artwork"> | string | null
    medium?: StringNullableWithAggregatesFilter<"Artwork"> | string | null
    dimensions?: StringNullableWithAggregatesFilter<"Artwork"> | string | null
    description?: StringNullableWithAggregatesFilter<"Artwork"> | string | null
    audioUrl?: StringNullableWithAggregatesFilter<"Artwork"> | string | null
    qrCode?: StringNullableWithAggregatesFilter<"Artwork"> | string | null
  }

  export type MuseumRoomWhereInput = {
    AND?: MuseumRoomWhereInput | MuseumRoomWhereInput[]
    OR?: MuseumRoomWhereInput[]
    NOT?: MuseumRoomWhereInput | MuseumRoomWhereInput[]
    id?: StringFilter<"MuseumRoom"> | string
    roomNumber?: StringFilter<"MuseumRoom"> | string
    title?: StringFilter<"MuseumRoom"> | string
    building?: StringFilter<"MuseumRoom"> | string
    floor?: IntFilter<"MuseumRoom"> | number
    description?: StringNullableFilter<"MuseumRoom"> | string | null
    mapX?: FloatFilter<"MuseumRoom"> | number
    mapY?: FloatFilter<"MuseumRoom"> | number
    mapWidth?: FloatFilter<"MuseumRoom"> | number
    mapHeight?: FloatFilter<"MuseumRoom"> | number
    artworks?: ArtworkListRelationFilter
  }

  export type MuseumRoomOrderByWithRelationInput = {
    id?: SortOrder
    roomNumber?: SortOrder
    title?: SortOrder
    building?: SortOrder
    floor?: SortOrder
    description?: SortOrderInput | SortOrder
    mapX?: SortOrder
    mapY?: SortOrder
    mapWidth?: SortOrder
    mapHeight?: SortOrder
    artworks?: ArtworkOrderByRelationAggregateInput
  }

  export type MuseumRoomWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: MuseumRoomWhereInput | MuseumRoomWhereInput[]
    OR?: MuseumRoomWhereInput[]
    NOT?: MuseumRoomWhereInput | MuseumRoomWhereInput[]
    roomNumber?: StringFilter<"MuseumRoom"> | string
    title?: StringFilter<"MuseumRoom"> | string
    building?: StringFilter<"MuseumRoom"> | string
    floor?: IntFilter<"MuseumRoom"> | number
    description?: StringNullableFilter<"MuseumRoom"> | string | null
    mapX?: FloatFilter<"MuseumRoom"> | number
    mapY?: FloatFilter<"MuseumRoom"> | number
    mapWidth?: FloatFilter<"MuseumRoom"> | number
    mapHeight?: FloatFilter<"MuseumRoom"> | number
    artworks?: ArtworkListRelationFilter
  }, "id">

  export type MuseumRoomOrderByWithAggregationInput = {
    id?: SortOrder
    roomNumber?: SortOrder
    title?: SortOrder
    building?: SortOrder
    floor?: SortOrder
    description?: SortOrderInput | SortOrder
    mapX?: SortOrder
    mapY?: SortOrder
    mapWidth?: SortOrder
    mapHeight?: SortOrder
    _count?: MuseumRoomCountOrderByAggregateInput
    _avg?: MuseumRoomAvgOrderByAggregateInput
    _max?: MuseumRoomMaxOrderByAggregateInput
    _min?: MuseumRoomMinOrderByAggregateInput
    _sum?: MuseumRoomSumOrderByAggregateInput
  }

  export type MuseumRoomScalarWhereWithAggregatesInput = {
    AND?: MuseumRoomScalarWhereWithAggregatesInput | MuseumRoomScalarWhereWithAggregatesInput[]
    OR?: MuseumRoomScalarWhereWithAggregatesInput[]
    NOT?: MuseumRoomScalarWhereWithAggregatesInput | MuseumRoomScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"MuseumRoom"> | string
    roomNumber?: StringWithAggregatesFilter<"MuseumRoom"> | string
    title?: StringWithAggregatesFilter<"MuseumRoom"> | string
    building?: StringWithAggregatesFilter<"MuseumRoom"> | string
    floor?: IntWithAggregatesFilter<"MuseumRoom"> | number
    description?: StringNullableWithAggregatesFilter<"MuseumRoom"> | string | null
    mapX?: FloatWithAggregatesFilter<"MuseumRoom"> | number
    mapY?: FloatWithAggregatesFilter<"MuseumRoom"> | number
    mapWidth?: FloatWithAggregatesFilter<"MuseumRoom"> | number
    mapHeight?: FloatWithAggregatesFilter<"MuseumRoom"> | number
  }

  export type MuseumCollectionWhereInput = {
    AND?: MuseumCollectionWhereInput | MuseumCollectionWhereInput[]
    OR?: MuseumCollectionWhereInput[]
    NOT?: MuseumCollectionWhereInput | MuseumCollectionWhereInput[]
    id?: StringFilter<"MuseumCollection"> | string
    title?: StringFilter<"MuseumCollection"> | string
    description?: StringNullableFilter<"MuseumCollection"> | string | null
    coverImageUrl?: StringNullableFilter<"MuseumCollection"> | string | null
    artworks?: ArtworkListRelationFilter
  }

  export type MuseumCollectionOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    coverImageUrl?: SortOrderInput | SortOrder
    artworks?: ArtworkOrderByRelationAggregateInput
  }

  export type MuseumCollectionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: MuseumCollectionWhereInput | MuseumCollectionWhereInput[]
    OR?: MuseumCollectionWhereInput[]
    NOT?: MuseumCollectionWhereInput | MuseumCollectionWhereInput[]
    title?: StringFilter<"MuseumCollection"> | string
    description?: StringNullableFilter<"MuseumCollection"> | string | null
    coverImageUrl?: StringNullableFilter<"MuseumCollection"> | string | null
    artworks?: ArtworkListRelationFilter
  }, "id">

  export type MuseumCollectionOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    coverImageUrl?: SortOrderInput | SortOrder
    _count?: MuseumCollectionCountOrderByAggregateInput
    _max?: MuseumCollectionMaxOrderByAggregateInput
    _min?: MuseumCollectionMinOrderByAggregateInput
  }

  export type MuseumCollectionScalarWhereWithAggregatesInput = {
    AND?: MuseumCollectionScalarWhereWithAggregatesInput | MuseumCollectionScalarWhereWithAggregatesInput[]
    OR?: MuseumCollectionScalarWhereWithAggregatesInput[]
    NOT?: MuseumCollectionScalarWhereWithAggregatesInput | MuseumCollectionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"MuseumCollection"> | string
    title?: StringWithAggregatesFilter<"MuseumCollection"> | string
    description?: StringNullableWithAggregatesFilter<"MuseumCollection"> | string | null
    coverImageUrl?: StringNullableWithAggregatesFilter<"MuseumCollection"> | string | null
  }

  export type TourWhereInput = {
    AND?: TourWhereInput | TourWhereInput[]
    OR?: TourWhereInput[]
    NOT?: TourWhereInput | TourWhereInput[]
    id?: StringFilter<"Tour"> | string
    title?: StringFilter<"Tour"> | string
    description?: StringNullableFilter<"Tour"> | string | null
    coverImageUrl?: StringNullableFilter<"Tour"> | string | null
    durationMinutes?: IntNullableFilter<"Tour"> | number | null
    difficulty?: StringNullableFilter<"Tour"> | string | null
    artworks?: TourArtworkListRelationFilter
    savedBy?: SavedTourListRelationFilter
  }

  export type TourOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    coverImageUrl?: SortOrderInput | SortOrder
    durationMinutes?: SortOrderInput | SortOrder
    difficulty?: SortOrderInput | SortOrder
    artworks?: TourArtworkOrderByRelationAggregateInput
    savedBy?: SavedTourOrderByRelationAggregateInput
  }

  export type TourWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: TourWhereInput | TourWhereInput[]
    OR?: TourWhereInput[]
    NOT?: TourWhereInput | TourWhereInput[]
    title?: StringFilter<"Tour"> | string
    description?: StringNullableFilter<"Tour"> | string | null
    coverImageUrl?: StringNullableFilter<"Tour"> | string | null
    durationMinutes?: IntNullableFilter<"Tour"> | number | null
    difficulty?: StringNullableFilter<"Tour"> | string | null
    artworks?: TourArtworkListRelationFilter
    savedBy?: SavedTourListRelationFilter
  }, "id">

  export type TourOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    coverImageUrl?: SortOrderInput | SortOrder
    durationMinutes?: SortOrderInput | SortOrder
    difficulty?: SortOrderInput | SortOrder
    _count?: TourCountOrderByAggregateInput
    _avg?: TourAvgOrderByAggregateInput
    _max?: TourMaxOrderByAggregateInput
    _min?: TourMinOrderByAggregateInput
    _sum?: TourSumOrderByAggregateInput
  }

  export type TourScalarWhereWithAggregatesInput = {
    AND?: TourScalarWhereWithAggregatesInput | TourScalarWhereWithAggregatesInput[]
    OR?: TourScalarWhereWithAggregatesInput[]
    NOT?: TourScalarWhereWithAggregatesInput | TourScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Tour"> | string
    title?: StringWithAggregatesFilter<"Tour"> | string
    description?: StringNullableWithAggregatesFilter<"Tour"> | string | null
    coverImageUrl?: StringNullableWithAggregatesFilter<"Tour"> | string | null
    durationMinutes?: IntNullableWithAggregatesFilter<"Tour"> | number | null
    difficulty?: StringNullableWithAggregatesFilter<"Tour"> | string | null
  }

  export type TourArtworkWhereInput = {
    AND?: TourArtworkWhereInput | TourArtworkWhereInput[]
    OR?: TourArtworkWhereInput[]
    NOT?: TourArtworkWhereInput | TourArtworkWhereInput[]
    tourId?: StringFilter<"TourArtwork"> | string
    artworkId?: StringFilter<"TourArtwork"> | string
    order?: IntNullableFilter<"TourArtwork"> | number | null
    tour?: XOR<TourScalarRelationFilter, TourWhereInput>
    artwork?: XOR<ArtworkScalarRelationFilter, ArtworkWhereInput>
  }

  export type TourArtworkOrderByWithRelationInput = {
    tourId?: SortOrder
    artworkId?: SortOrder
    order?: SortOrderInput | SortOrder
    tour?: TourOrderByWithRelationInput
    artwork?: ArtworkOrderByWithRelationInput
  }

  export type TourArtworkWhereUniqueInput = Prisma.AtLeast<{
    tourId_artworkId?: TourArtworkTourIdArtworkIdCompoundUniqueInput
    AND?: TourArtworkWhereInput | TourArtworkWhereInput[]
    OR?: TourArtworkWhereInput[]
    NOT?: TourArtworkWhereInput | TourArtworkWhereInput[]
    tourId?: StringFilter<"TourArtwork"> | string
    artworkId?: StringFilter<"TourArtwork"> | string
    order?: IntNullableFilter<"TourArtwork"> | number | null
    tour?: XOR<TourScalarRelationFilter, TourWhereInput>
    artwork?: XOR<ArtworkScalarRelationFilter, ArtworkWhereInput>
  }, "tourId_artworkId">

  export type TourArtworkOrderByWithAggregationInput = {
    tourId?: SortOrder
    artworkId?: SortOrder
    order?: SortOrderInput | SortOrder
    _count?: TourArtworkCountOrderByAggregateInput
    _avg?: TourArtworkAvgOrderByAggregateInput
    _max?: TourArtworkMaxOrderByAggregateInput
    _min?: TourArtworkMinOrderByAggregateInput
    _sum?: TourArtworkSumOrderByAggregateInput
  }

  export type TourArtworkScalarWhereWithAggregatesInput = {
    AND?: TourArtworkScalarWhereWithAggregatesInput | TourArtworkScalarWhereWithAggregatesInput[]
    OR?: TourArtworkScalarWhereWithAggregatesInput[]
    NOT?: TourArtworkScalarWhereWithAggregatesInput | TourArtworkScalarWhereWithAggregatesInput[]
    tourId?: StringWithAggregatesFilter<"TourArtwork"> | string
    artworkId?: StringWithAggregatesFilter<"TourArtwork"> | string
    order?: IntNullableWithAggregatesFilter<"TourArtwork"> | number | null
  }

  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    firebaseUid?: StringFilter<"User"> | string
    displayName?: StringFilter<"User"> | string
    email?: StringNullableFilter<"User"> | string | null
    avatarUrl?: StringNullableFilter<"User"> | string | null
    level?: IntFilter<"User"> | number
    score?: IntFilter<"User"> | number
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    savedArtworks?: SavedArtworkListRelationFilter
    savedTours?: SavedTourListRelationFilter
    conversations?: AssistantConversationListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    firebaseUid?: SortOrder
    displayName?: SortOrder
    email?: SortOrderInput | SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    level?: SortOrder
    score?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    savedArtworks?: SavedArtworkOrderByRelationAggregateInput
    savedTours?: SavedTourOrderByRelationAggregateInput
    conversations?: AssistantConversationOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    firebaseUid?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    displayName?: StringFilter<"User"> | string
    email?: StringNullableFilter<"User"> | string | null
    avatarUrl?: StringNullableFilter<"User"> | string | null
    level?: IntFilter<"User"> | number
    score?: IntFilter<"User"> | number
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    savedArtworks?: SavedArtworkListRelationFilter
    savedTours?: SavedTourListRelationFilter
    conversations?: AssistantConversationListRelationFilter
  }, "id" | "firebaseUid">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    firebaseUid?: SortOrder
    displayName?: SortOrder
    email?: SortOrderInput | SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    level?: SortOrder
    score?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    firebaseUid?: StringWithAggregatesFilter<"User"> | string
    displayName?: StringWithAggregatesFilter<"User"> | string
    email?: StringNullableWithAggregatesFilter<"User"> | string | null
    avatarUrl?: StringNullableWithAggregatesFilter<"User"> | string | null
    level?: IntWithAggregatesFilter<"User"> | number
    score?: IntWithAggregatesFilter<"User"> | number
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type SavedArtworkWhereInput = {
    AND?: SavedArtworkWhereInput | SavedArtworkWhereInput[]
    OR?: SavedArtworkWhereInput[]
    NOT?: SavedArtworkWhereInput | SavedArtworkWhereInput[]
    userId?: StringFilter<"SavedArtwork"> | string
    artworkId?: StringFilter<"SavedArtwork"> | string
    createdAt?: DateTimeFilter<"SavedArtwork"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    artwork?: XOR<ArtworkScalarRelationFilter, ArtworkWhereInput>
  }

  export type SavedArtworkOrderByWithRelationInput = {
    userId?: SortOrder
    artworkId?: SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
    artwork?: ArtworkOrderByWithRelationInput
  }

  export type SavedArtworkWhereUniqueInput = Prisma.AtLeast<{
    userId_artworkId?: SavedArtworkUserIdArtworkIdCompoundUniqueInput
    AND?: SavedArtworkWhereInput | SavedArtworkWhereInput[]
    OR?: SavedArtworkWhereInput[]
    NOT?: SavedArtworkWhereInput | SavedArtworkWhereInput[]
    userId?: StringFilter<"SavedArtwork"> | string
    artworkId?: StringFilter<"SavedArtwork"> | string
    createdAt?: DateTimeFilter<"SavedArtwork"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    artwork?: XOR<ArtworkScalarRelationFilter, ArtworkWhereInput>
  }, "userId_artworkId">

  export type SavedArtworkOrderByWithAggregationInput = {
    userId?: SortOrder
    artworkId?: SortOrder
    createdAt?: SortOrder
    _count?: SavedArtworkCountOrderByAggregateInput
    _max?: SavedArtworkMaxOrderByAggregateInput
    _min?: SavedArtworkMinOrderByAggregateInput
  }

  export type SavedArtworkScalarWhereWithAggregatesInput = {
    AND?: SavedArtworkScalarWhereWithAggregatesInput | SavedArtworkScalarWhereWithAggregatesInput[]
    OR?: SavedArtworkScalarWhereWithAggregatesInput[]
    NOT?: SavedArtworkScalarWhereWithAggregatesInput | SavedArtworkScalarWhereWithAggregatesInput[]
    userId?: StringWithAggregatesFilter<"SavedArtwork"> | string
    artworkId?: StringWithAggregatesFilter<"SavedArtwork"> | string
    createdAt?: DateTimeWithAggregatesFilter<"SavedArtwork"> | Date | string
  }

  export type SavedTourWhereInput = {
    AND?: SavedTourWhereInput | SavedTourWhereInput[]
    OR?: SavedTourWhereInput[]
    NOT?: SavedTourWhereInput | SavedTourWhereInput[]
    userId?: StringFilter<"SavedTour"> | string
    tourId?: StringFilter<"SavedTour"> | string
    createdAt?: DateTimeFilter<"SavedTour"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    tour?: XOR<TourScalarRelationFilter, TourWhereInput>
  }

  export type SavedTourOrderByWithRelationInput = {
    userId?: SortOrder
    tourId?: SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
    tour?: TourOrderByWithRelationInput
  }

  export type SavedTourWhereUniqueInput = Prisma.AtLeast<{
    userId_tourId?: SavedTourUserIdTourIdCompoundUniqueInput
    AND?: SavedTourWhereInput | SavedTourWhereInput[]
    OR?: SavedTourWhereInput[]
    NOT?: SavedTourWhereInput | SavedTourWhereInput[]
    userId?: StringFilter<"SavedTour"> | string
    tourId?: StringFilter<"SavedTour"> | string
    createdAt?: DateTimeFilter<"SavedTour"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    tour?: XOR<TourScalarRelationFilter, TourWhereInput>
  }, "userId_tourId">

  export type SavedTourOrderByWithAggregationInput = {
    userId?: SortOrder
    tourId?: SortOrder
    createdAt?: SortOrder
    _count?: SavedTourCountOrderByAggregateInput
    _max?: SavedTourMaxOrderByAggregateInput
    _min?: SavedTourMinOrderByAggregateInput
  }

  export type SavedTourScalarWhereWithAggregatesInput = {
    AND?: SavedTourScalarWhereWithAggregatesInput | SavedTourScalarWhereWithAggregatesInput[]
    OR?: SavedTourScalarWhereWithAggregatesInput[]
    NOT?: SavedTourScalarWhereWithAggregatesInput | SavedTourScalarWhereWithAggregatesInput[]
    userId?: StringWithAggregatesFilter<"SavedTour"> | string
    tourId?: StringWithAggregatesFilter<"SavedTour"> | string
    createdAt?: DateTimeWithAggregatesFilter<"SavedTour"> | Date | string
  }

  export type AssistantConversationWhereInput = {
    AND?: AssistantConversationWhereInput | AssistantConversationWhereInput[]
    OR?: AssistantConversationWhereInput[]
    NOT?: AssistantConversationWhereInput | AssistantConversationWhereInput[]
    id?: StringFilter<"AssistantConversation"> | string
    userId?: StringFilter<"AssistantConversation"> | string
    title?: StringNullableFilter<"AssistantConversation"> | string | null
    createdAt?: DateTimeFilter<"AssistantConversation"> | Date | string
    updatedAt?: DateTimeFilter<"AssistantConversation"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    messages?: AssistantMessageListRelationFilter
  }

  export type AssistantConversationOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    title?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
    messages?: AssistantMessageOrderByRelationAggregateInput
  }

  export type AssistantConversationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AssistantConversationWhereInput | AssistantConversationWhereInput[]
    OR?: AssistantConversationWhereInput[]
    NOT?: AssistantConversationWhereInput | AssistantConversationWhereInput[]
    userId?: StringFilter<"AssistantConversation"> | string
    title?: StringNullableFilter<"AssistantConversation"> | string | null
    createdAt?: DateTimeFilter<"AssistantConversation"> | Date | string
    updatedAt?: DateTimeFilter<"AssistantConversation"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    messages?: AssistantMessageListRelationFilter
  }, "id">

  export type AssistantConversationOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    title?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: AssistantConversationCountOrderByAggregateInput
    _max?: AssistantConversationMaxOrderByAggregateInput
    _min?: AssistantConversationMinOrderByAggregateInput
  }

  export type AssistantConversationScalarWhereWithAggregatesInput = {
    AND?: AssistantConversationScalarWhereWithAggregatesInput | AssistantConversationScalarWhereWithAggregatesInput[]
    OR?: AssistantConversationScalarWhereWithAggregatesInput[]
    NOT?: AssistantConversationScalarWhereWithAggregatesInput | AssistantConversationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AssistantConversation"> | string
    userId?: StringWithAggregatesFilter<"AssistantConversation"> | string
    title?: StringNullableWithAggregatesFilter<"AssistantConversation"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"AssistantConversation"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"AssistantConversation"> | Date | string
  }

  export type AssistantMessageWhereInput = {
    AND?: AssistantMessageWhereInput | AssistantMessageWhereInput[]
    OR?: AssistantMessageWhereInput[]
    NOT?: AssistantMessageWhereInput | AssistantMessageWhereInput[]
    id?: StringFilter<"AssistantMessage"> | string
    conversationId?: StringFilter<"AssistantMessage"> | string
    role?: StringFilter<"AssistantMessage"> | string
    content?: StringFilter<"AssistantMessage"> | string
    createdAt?: DateTimeFilter<"AssistantMessage"> | Date | string
    conversation?: XOR<AssistantConversationScalarRelationFilter, AssistantConversationWhereInput>
  }

  export type AssistantMessageOrderByWithRelationInput = {
    id?: SortOrder
    conversationId?: SortOrder
    role?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
    conversation?: AssistantConversationOrderByWithRelationInput
  }

  export type AssistantMessageWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AssistantMessageWhereInput | AssistantMessageWhereInput[]
    OR?: AssistantMessageWhereInput[]
    NOT?: AssistantMessageWhereInput | AssistantMessageWhereInput[]
    conversationId?: StringFilter<"AssistantMessage"> | string
    role?: StringFilter<"AssistantMessage"> | string
    content?: StringFilter<"AssistantMessage"> | string
    createdAt?: DateTimeFilter<"AssistantMessage"> | Date | string
    conversation?: XOR<AssistantConversationScalarRelationFilter, AssistantConversationWhereInput>
  }, "id">

  export type AssistantMessageOrderByWithAggregationInput = {
    id?: SortOrder
    conversationId?: SortOrder
    role?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
    _count?: AssistantMessageCountOrderByAggregateInput
    _max?: AssistantMessageMaxOrderByAggregateInput
    _min?: AssistantMessageMinOrderByAggregateInput
  }

  export type AssistantMessageScalarWhereWithAggregatesInput = {
    AND?: AssistantMessageScalarWhereWithAggregatesInput | AssistantMessageScalarWhereWithAggregatesInput[]
    OR?: AssistantMessageScalarWhereWithAggregatesInput[]
    NOT?: AssistantMessageScalarWhereWithAggregatesInput | AssistantMessageScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AssistantMessage"> | string
    conversationId?: StringWithAggregatesFilter<"AssistantMessage"> | string
    role?: StringWithAggregatesFilter<"AssistantMessage"> | string
    content?: StringWithAggregatesFilter<"AssistantMessage"> | string
    createdAt?: DateTimeWithAggregatesFilter<"AssistantMessage"> | Date | string
  }

  export type ArtistCreateInput = {
    id: string
    name: string
    birthYear?: number | null
    deathYear?: number | null
    nationality?: string | null
    biography?: string | null
    portraitImageUrl?: string | null
    artworks?: ArtworkCreateNestedManyWithoutArtistInput
  }

  export type ArtistUncheckedCreateInput = {
    id: string
    name: string
    birthYear?: number | null
    deathYear?: number | null
    nationality?: string | null
    biography?: string | null
    portraitImageUrl?: string | null
    artworks?: ArtworkUncheckedCreateNestedManyWithoutArtistInput
  }

  export type ArtistUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    birthYear?: NullableIntFieldUpdateOperationsInput | number | null
    deathYear?: NullableIntFieldUpdateOperationsInput | number | null
    nationality?: NullableStringFieldUpdateOperationsInput | string | null
    biography?: NullableStringFieldUpdateOperationsInput | string | null
    portraitImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    artworks?: ArtworkUpdateManyWithoutArtistNestedInput
  }

  export type ArtistUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    birthYear?: NullableIntFieldUpdateOperationsInput | number | null
    deathYear?: NullableIntFieldUpdateOperationsInput | number | null
    nationality?: NullableStringFieldUpdateOperationsInput | string | null
    biography?: NullableStringFieldUpdateOperationsInput | string | null
    portraitImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    artworks?: ArtworkUncheckedUpdateManyWithoutArtistNestedInput
  }

  export type ArtistCreateManyInput = {
    id: string
    name: string
    birthYear?: number | null
    deathYear?: number | null
    nationality?: string | null
    biography?: string | null
    portraitImageUrl?: string | null
  }

  export type ArtistUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    birthYear?: NullableIntFieldUpdateOperationsInput | number | null
    deathYear?: NullableIntFieldUpdateOperationsInput | number | null
    nationality?: NullableStringFieldUpdateOperationsInput | string | null
    biography?: NullableStringFieldUpdateOperationsInput | string | null
    portraitImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ArtistUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    birthYear?: NullableIntFieldUpdateOperationsInput | number | null
    deathYear?: NullableIntFieldUpdateOperationsInput | number | null
    nationality?: NullableStringFieldUpdateOperationsInput | string | null
    biography?: NullableStringFieldUpdateOperationsInput | string | null
    portraitImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ArtworkCreateInput = {
    id: string
    title: string
    imageUrl?: string | null
    year?: string | null
    medium?: string | null
    dimensions?: string | null
    description?: string | null
    audioUrl?: string | null
    qrCode?: string | null
    artist?: ArtistCreateNestedOneWithoutArtworksInput
    room?: MuseumRoomCreateNestedOneWithoutArtworksInput
    collection?: MuseumCollectionCreateNestedOneWithoutArtworksInput
    tours?: TourArtworkCreateNestedManyWithoutArtworkInput
    savedBy?: SavedArtworkCreateNestedManyWithoutArtworkInput
  }

  export type ArtworkUncheckedCreateInput = {
    id: string
    title: string
    imageUrl?: string | null
    artistId?: string | null
    roomId?: string | null
    collectionId?: string | null
    year?: string | null
    medium?: string | null
    dimensions?: string | null
    description?: string | null
    audioUrl?: string | null
    qrCode?: string | null
    tours?: TourArtworkUncheckedCreateNestedManyWithoutArtworkInput
    savedBy?: SavedArtworkUncheckedCreateNestedManyWithoutArtworkInput
  }

  export type ArtworkUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    year?: NullableStringFieldUpdateOperationsInput | string | null
    medium?: NullableStringFieldUpdateOperationsInput | string | null
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    audioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    artist?: ArtistUpdateOneWithoutArtworksNestedInput
    room?: MuseumRoomUpdateOneWithoutArtworksNestedInput
    collection?: MuseumCollectionUpdateOneWithoutArtworksNestedInput
    tours?: TourArtworkUpdateManyWithoutArtworkNestedInput
    savedBy?: SavedArtworkUpdateManyWithoutArtworkNestedInput
  }

  export type ArtworkUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    artistId?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    collectionId?: NullableStringFieldUpdateOperationsInput | string | null
    year?: NullableStringFieldUpdateOperationsInput | string | null
    medium?: NullableStringFieldUpdateOperationsInput | string | null
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    audioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    tours?: TourArtworkUncheckedUpdateManyWithoutArtworkNestedInput
    savedBy?: SavedArtworkUncheckedUpdateManyWithoutArtworkNestedInput
  }

  export type ArtworkCreateManyInput = {
    id: string
    title: string
    imageUrl?: string | null
    artistId?: string | null
    roomId?: string | null
    collectionId?: string | null
    year?: string | null
    medium?: string | null
    dimensions?: string | null
    description?: string | null
    audioUrl?: string | null
    qrCode?: string | null
  }

  export type ArtworkUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    year?: NullableStringFieldUpdateOperationsInput | string | null
    medium?: NullableStringFieldUpdateOperationsInput | string | null
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    audioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ArtworkUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    artistId?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    collectionId?: NullableStringFieldUpdateOperationsInput | string | null
    year?: NullableStringFieldUpdateOperationsInput | string | null
    medium?: NullableStringFieldUpdateOperationsInput | string | null
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    audioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MuseumRoomCreateInput = {
    id: string
    roomNumber: string
    title: string
    building: string
    floor: number
    description?: string | null
    mapX: number
    mapY: number
    mapWidth: number
    mapHeight: number
    artworks?: ArtworkCreateNestedManyWithoutRoomInput
  }

  export type MuseumRoomUncheckedCreateInput = {
    id: string
    roomNumber: string
    title: string
    building: string
    floor: number
    description?: string | null
    mapX: number
    mapY: number
    mapWidth: number
    mapHeight: number
    artworks?: ArtworkUncheckedCreateNestedManyWithoutRoomInput
  }

  export type MuseumRoomUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomNumber?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    building?: StringFieldUpdateOperationsInput | string
    floor?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    mapX?: FloatFieldUpdateOperationsInput | number
    mapY?: FloatFieldUpdateOperationsInput | number
    mapWidth?: FloatFieldUpdateOperationsInput | number
    mapHeight?: FloatFieldUpdateOperationsInput | number
    artworks?: ArtworkUpdateManyWithoutRoomNestedInput
  }

  export type MuseumRoomUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomNumber?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    building?: StringFieldUpdateOperationsInput | string
    floor?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    mapX?: FloatFieldUpdateOperationsInput | number
    mapY?: FloatFieldUpdateOperationsInput | number
    mapWidth?: FloatFieldUpdateOperationsInput | number
    mapHeight?: FloatFieldUpdateOperationsInput | number
    artworks?: ArtworkUncheckedUpdateManyWithoutRoomNestedInput
  }

  export type MuseumRoomCreateManyInput = {
    id: string
    roomNumber: string
    title: string
    building: string
    floor: number
    description?: string | null
    mapX: number
    mapY: number
    mapWidth: number
    mapHeight: number
  }

  export type MuseumRoomUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomNumber?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    building?: StringFieldUpdateOperationsInput | string
    floor?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    mapX?: FloatFieldUpdateOperationsInput | number
    mapY?: FloatFieldUpdateOperationsInput | number
    mapWidth?: FloatFieldUpdateOperationsInput | number
    mapHeight?: FloatFieldUpdateOperationsInput | number
  }

  export type MuseumRoomUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomNumber?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    building?: StringFieldUpdateOperationsInput | string
    floor?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    mapX?: FloatFieldUpdateOperationsInput | number
    mapY?: FloatFieldUpdateOperationsInput | number
    mapWidth?: FloatFieldUpdateOperationsInput | number
    mapHeight?: FloatFieldUpdateOperationsInput | number
  }

  export type MuseumCollectionCreateInput = {
    id: string
    title: string
    description?: string | null
    coverImageUrl?: string | null
    artworks?: ArtworkCreateNestedManyWithoutCollectionInput
  }

  export type MuseumCollectionUncheckedCreateInput = {
    id: string
    title: string
    description?: string | null
    coverImageUrl?: string | null
    artworks?: ArtworkUncheckedCreateNestedManyWithoutCollectionInput
  }

  export type MuseumCollectionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    coverImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    artworks?: ArtworkUpdateManyWithoutCollectionNestedInput
  }

  export type MuseumCollectionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    coverImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    artworks?: ArtworkUncheckedUpdateManyWithoutCollectionNestedInput
  }

  export type MuseumCollectionCreateManyInput = {
    id: string
    title: string
    description?: string | null
    coverImageUrl?: string | null
  }

  export type MuseumCollectionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    coverImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MuseumCollectionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    coverImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type TourCreateInput = {
    id: string
    title: string
    description?: string | null
    coverImageUrl?: string | null
    durationMinutes?: number | null
    difficulty?: string | null
    artworks?: TourArtworkCreateNestedManyWithoutTourInput
    savedBy?: SavedTourCreateNestedManyWithoutTourInput
  }

  export type TourUncheckedCreateInput = {
    id: string
    title: string
    description?: string | null
    coverImageUrl?: string | null
    durationMinutes?: number | null
    difficulty?: string | null
    artworks?: TourArtworkUncheckedCreateNestedManyWithoutTourInput
    savedBy?: SavedTourUncheckedCreateNestedManyWithoutTourInput
  }

  export type TourUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    coverImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    durationMinutes?: NullableIntFieldUpdateOperationsInput | number | null
    difficulty?: NullableStringFieldUpdateOperationsInput | string | null
    artworks?: TourArtworkUpdateManyWithoutTourNestedInput
    savedBy?: SavedTourUpdateManyWithoutTourNestedInput
  }

  export type TourUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    coverImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    durationMinutes?: NullableIntFieldUpdateOperationsInput | number | null
    difficulty?: NullableStringFieldUpdateOperationsInput | string | null
    artworks?: TourArtworkUncheckedUpdateManyWithoutTourNestedInput
    savedBy?: SavedTourUncheckedUpdateManyWithoutTourNestedInput
  }

  export type TourCreateManyInput = {
    id: string
    title: string
    description?: string | null
    coverImageUrl?: string | null
    durationMinutes?: number | null
    difficulty?: string | null
  }

  export type TourUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    coverImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    durationMinutes?: NullableIntFieldUpdateOperationsInput | number | null
    difficulty?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type TourUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    coverImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    durationMinutes?: NullableIntFieldUpdateOperationsInput | number | null
    difficulty?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type TourArtworkCreateInput = {
    order?: number | null
    tour: TourCreateNestedOneWithoutArtworksInput
    artwork: ArtworkCreateNestedOneWithoutToursInput
  }

  export type TourArtworkUncheckedCreateInput = {
    tourId: string
    artworkId: string
    order?: number | null
  }

  export type TourArtworkUpdateInput = {
    order?: NullableIntFieldUpdateOperationsInput | number | null
    tour?: TourUpdateOneRequiredWithoutArtworksNestedInput
    artwork?: ArtworkUpdateOneRequiredWithoutToursNestedInput
  }

  export type TourArtworkUncheckedUpdateInput = {
    tourId?: StringFieldUpdateOperationsInput | string
    artworkId?: StringFieldUpdateOperationsInput | string
    order?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type TourArtworkCreateManyInput = {
    tourId: string
    artworkId: string
    order?: number | null
  }

  export type TourArtworkUpdateManyMutationInput = {
    order?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type TourArtworkUncheckedUpdateManyInput = {
    tourId?: StringFieldUpdateOperationsInput | string
    artworkId?: StringFieldUpdateOperationsInput | string
    order?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type UserCreateInput = {
    id: string
    firebaseUid: string
    displayName: string
    email?: string | null
    avatarUrl?: string | null
    level?: number
    score?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    savedArtworks?: SavedArtworkCreateNestedManyWithoutUserInput
    savedTours?: SavedTourCreateNestedManyWithoutUserInput
    conversations?: AssistantConversationCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id: string
    firebaseUid: string
    displayName: string
    email?: string | null
    avatarUrl?: string | null
    level?: number
    score?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    savedArtworks?: SavedArtworkUncheckedCreateNestedManyWithoutUserInput
    savedTours?: SavedTourUncheckedCreateNestedManyWithoutUserInput
    conversations?: AssistantConversationUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    firebaseUid?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    savedArtworks?: SavedArtworkUpdateManyWithoutUserNestedInput
    savedTours?: SavedTourUpdateManyWithoutUserNestedInput
    conversations?: AssistantConversationUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    firebaseUid?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    savedArtworks?: SavedArtworkUncheckedUpdateManyWithoutUserNestedInput
    savedTours?: SavedTourUncheckedUpdateManyWithoutUserNestedInput
    conversations?: AssistantConversationUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id: string
    firebaseUid: string
    displayName: string
    email?: string | null
    avatarUrl?: string | null
    level?: number
    score?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    firebaseUid?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    firebaseUid?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SavedArtworkCreateInput = {
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutSavedArtworksInput
    artwork: ArtworkCreateNestedOneWithoutSavedByInput
  }

  export type SavedArtworkUncheckedCreateInput = {
    userId: string
    artworkId: string
    createdAt?: Date | string
  }

  export type SavedArtworkUpdateInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutSavedArtworksNestedInput
    artwork?: ArtworkUpdateOneRequiredWithoutSavedByNestedInput
  }

  export type SavedArtworkUncheckedUpdateInput = {
    userId?: StringFieldUpdateOperationsInput | string
    artworkId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SavedArtworkCreateManyInput = {
    userId: string
    artworkId: string
    createdAt?: Date | string
  }

  export type SavedArtworkUpdateManyMutationInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SavedArtworkUncheckedUpdateManyInput = {
    userId?: StringFieldUpdateOperationsInput | string
    artworkId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SavedTourCreateInput = {
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutSavedToursInput
    tour: TourCreateNestedOneWithoutSavedByInput
  }

  export type SavedTourUncheckedCreateInput = {
    userId: string
    tourId: string
    createdAt?: Date | string
  }

  export type SavedTourUpdateInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutSavedToursNestedInput
    tour?: TourUpdateOneRequiredWithoutSavedByNestedInput
  }

  export type SavedTourUncheckedUpdateInput = {
    userId?: StringFieldUpdateOperationsInput | string
    tourId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SavedTourCreateManyInput = {
    userId: string
    tourId: string
    createdAt?: Date | string
  }

  export type SavedTourUpdateManyMutationInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SavedTourUncheckedUpdateManyInput = {
    userId?: StringFieldUpdateOperationsInput | string
    tourId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssistantConversationCreateInput = {
    id: string
    title?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutConversationsInput
    messages?: AssistantMessageCreateNestedManyWithoutConversationInput
  }

  export type AssistantConversationUncheckedCreateInput = {
    id: string
    userId: string
    title?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    messages?: AssistantMessageUncheckedCreateNestedManyWithoutConversationInput
  }

  export type AssistantConversationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutConversationsNestedInput
    messages?: AssistantMessageUpdateManyWithoutConversationNestedInput
  }

  export type AssistantConversationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messages?: AssistantMessageUncheckedUpdateManyWithoutConversationNestedInput
  }

  export type AssistantConversationCreateManyInput = {
    id: string
    userId: string
    title?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AssistantConversationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssistantConversationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssistantMessageCreateInput = {
    id: string
    role: string
    content: string
    createdAt?: Date | string
    conversation: AssistantConversationCreateNestedOneWithoutMessagesInput
  }

  export type AssistantMessageUncheckedCreateInput = {
    id: string
    conversationId: string
    role: string
    content: string
    createdAt?: Date | string
  }

  export type AssistantMessageUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    conversation?: AssistantConversationUpdateOneRequiredWithoutMessagesNestedInput
  }

  export type AssistantMessageUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    conversationId?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssistantMessageCreateManyInput = {
    id: string
    conversationId: string
    role: string
    content: string
    createdAt?: Date | string
  }

  export type AssistantMessageUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssistantMessageUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    conversationId?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type ArtworkListRelationFilter = {
    every?: ArtworkWhereInput
    some?: ArtworkWhereInput
    none?: ArtworkWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ArtworkOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ArtistCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    birthYear?: SortOrder
    deathYear?: SortOrder
    nationality?: SortOrder
    biography?: SortOrder
    portraitImageUrl?: SortOrder
  }

  export type ArtistAvgOrderByAggregateInput = {
    birthYear?: SortOrder
    deathYear?: SortOrder
  }

  export type ArtistMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    birthYear?: SortOrder
    deathYear?: SortOrder
    nationality?: SortOrder
    biography?: SortOrder
    portraitImageUrl?: SortOrder
  }

  export type ArtistMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    birthYear?: SortOrder
    deathYear?: SortOrder
    nationality?: SortOrder
    biography?: SortOrder
    portraitImageUrl?: SortOrder
  }

  export type ArtistSumOrderByAggregateInput = {
    birthYear?: SortOrder
    deathYear?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type ArtistNullableScalarRelationFilter = {
    is?: ArtistWhereInput | null
    isNot?: ArtistWhereInput | null
  }

  export type MuseumRoomNullableScalarRelationFilter = {
    is?: MuseumRoomWhereInput | null
    isNot?: MuseumRoomWhereInput | null
  }

  export type MuseumCollectionNullableScalarRelationFilter = {
    is?: MuseumCollectionWhereInput | null
    isNot?: MuseumCollectionWhereInput | null
  }

  export type TourArtworkListRelationFilter = {
    every?: TourArtworkWhereInput
    some?: TourArtworkWhereInput
    none?: TourArtworkWhereInput
  }

  export type SavedArtworkListRelationFilter = {
    every?: SavedArtworkWhereInput
    some?: SavedArtworkWhereInput
    none?: SavedArtworkWhereInput
  }

  export type TourArtworkOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SavedArtworkOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ArtworkCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    imageUrl?: SortOrder
    artistId?: SortOrder
    roomId?: SortOrder
    collectionId?: SortOrder
    year?: SortOrder
    medium?: SortOrder
    dimensions?: SortOrder
    description?: SortOrder
    audioUrl?: SortOrder
    qrCode?: SortOrder
  }

  export type ArtworkMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    imageUrl?: SortOrder
    artistId?: SortOrder
    roomId?: SortOrder
    collectionId?: SortOrder
    year?: SortOrder
    medium?: SortOrder
    dimensions?: SortOrder
    description?: SortOrder
    audioUrl?: SortOrder
    qrCode?: SortOrder
  }

  export type ArtworkMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    imageUrl?: SortOrder
    artistId?: SortOrder
    roomId?: SortOrder
    collectionId?: SortOrder
    year?: SortOrder
    medium?: SortOrder
    dimensions?: SortOrder
    description?: SortOrder
    audioUrl?: SortOrder
    qrCode?: SortOrder
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type MuseumRoomCountOrderByAggregateInput = {
    id?: SortOrder
    roomNumber?: SortOrder
    title?: SortOrder
    building?: SortOrder
    floor?: SortOrder
    description?: SortOrder
    mapX?: SortOrder
    mapY?: SortOrder
    mapWidth?: SortOrder
    mapHeight?: SortOrder
  }

  export type MuseumRoomAvgOrderByAggregateInput = {
    floor?: SortOrder
    mapX?: SortOrder
    mapY?: SortOrder
    mapWidth?: SortOrder
    mapHeight?: SortOrder
  }

  export type MuseumRoomMaxOrderByAggregateInput = {
    id?: SortOrder
    roomNumber?: SortOrder
    title?: SortOrder
    building?: SortOrder
    floor?: SortOrder
    description?: SortOrder
    mapX?: SortOrder
    mapY?: SortOrder
    mapWidth?: SortOrder
    mapHeight?: SortOrder
  }

  export type MuseumRoomMinOrderByAggregateInput = {
    id?: SortOrder
    roomNumber?: SortOrder
    title?: SortOrder
    building?: SortOrder
    floor?: SortOrder
    description?: SortOrder
    mapX?: SortOrder
    mapY?: SortOrder
    mapWidth?: SortOrder
    mapHeight?: SortOrder
  }

  export type MuseumRoomSumOrderByAggregateInput = {
    floor?: SortOrder
    mapX?: SortOrder
    mapY?: SortOrder
    mapWidth?: SortOrder
    mapHeight?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type MuseumCollectionCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    coverImageUrl?: SortOrder
  }

  export type MuseumCollectionMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    coverImageUrl?: SortOrder
  }

  export type MuseumCollectionMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    coverImageUrl?: SortOrder
  }

  export type SavedTourListRelationFilter = {
    every?: SavedTourWhereInput
    some?: SavedTourWhereInput
    none?: SavedTourWhereInput
  }

  export type SavedTourOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TourCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    coverImageUrl?: SortOrder
    durationMinutes?: SortOrder
    difficulty?: SortOrder
  }

  export type TourAvgOrderByAggregateInput = {
    durationMinutes?: SortOrder
  }

  export type TourMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    coverImageUrl?: SortOrder
    durationMinutes?: SortOrder
    difficulty?: SortOrder
  }

  export type TourMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    coverImageUrl?: SortOrder
    durationMinutes?: SortOrder
    difficulty?: SortOrder
  }

  export type TourSumOrderByAggregateInput = {
    durationMinutes?: SortOrder
  }

  export type TourScalarRelationFilter = {
    is?: TourWhereInput
    isNot?: TourWhereInput
  }

  export type ArtworkScalarRelationFilter = {
    is?: ArtworkWhereInput
    isNot?: ArtworkWhereInput
  }

  export type TourArtworkTourIdArtworkIdCompoundUniqueInput = {
    tourId: string
    artworkId: string
  }

  export type TourArtworkCountOrderByAggregateInput = {
    tourId?: SortOrder
    artworkId?: SortOrder
    order?: SortOrder
  }

  export type TourArtworkAvgOrderByAggregateInput = {
    order?: SortOrder
  }

  export type TourArtworkMaxOrderByAggregateInput = {
    tourId?: SortOrder
    artworkId?: SortOrder
    order?: SortOrder
  }

  export type TourArtworkMinOrderByAggregateInput = {
    tourId?: SortOrder
    artworkId?: SortOrder
    order?: SortOrder
  }

  export type TourArtworkSumOrderByAggregateInput = {
    order?: SortOrder
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type AssistantConversationListRelationFilter = {
    every?: AssistantConversationWhereInput
    some?: AssistantConversationWhereInput
    none?: AssistantConversationWhereInput
  }

  export type AssistantConversationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    firebaseUid?: SortOrder
    displayName?: SortOrder
    email?: SortOrder
    avatarUrl?: SortOrder
    level?: SortOrder
    score?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    level?: SortOrder
    score?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    firebaseUid?: SortOrder
    displayName?: SortOrder
    email?: SortOrder
    avatarUrl?: SortOrder
    level?: SortOrder
    score?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    firebaseUid?: SortOrder
    displayName?: SortOrder
    email?: SortOrder
    avatarUrl?: SortOrder
    level?: SortOrder
    score?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    level?: SortOrder
    score?: SortOrder
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type SavedArtworkUserIdArtworkIdCompoundUniqueInput = {
    userId: string
    artworkId: string
  }

  export type SavedArtworkCountOrderByAggregateInput = {
    userId?: SortOrder
    artworkId?: SortOrder
    createdAt?: SortOrder
  }

  export type SavedArtworkMaxOrderByAggregateInput = {
    userId?: SortOrder
    artworkId?: SortOrder
    createdAt?: SortOrder
  }

  export type SavedArtworkMinOrderByAggregateInput = {
    userId?: SortOrder
    artworkId?: SortOrder
    createdAt?: SortOrder
  }

  export type SavedTourUserIdTourIdCompoundUniqueInput = {
    userId: string
    tourId: string
  }

  export type SavedTourCountOrderByAggregateInput = {
    userId?: SortOrder
    tourId?: SortOrder
    createdAt?: SortOrder
  }

  export type SavedTourMaxOrderByAggregateInput = {
    userId?: SortOrder
    tourId?: SortOrder
    createdAt?: SortOrder
  }

  export type SavedTourMinOrderByAggregateInput = {
    userId?: SortOrder
    tourId?: SortOrder
    createdAt?: SortOrder
  }

  export type AssistantMessageListRelationFilter = {
    every?: AssistantMessageWhereInput
    some?: AssistantMessageWhereInput
    none?: AssistantMessageWhereInput
  }

  export type AssistantMessageOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AssistantConversationCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    title?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AssistantConversationMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    title?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AssistantConversationMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    title?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AssistantConversationScalarRelationFilter = {
    is?: AssistantConversationWhereInput
    isNot?: AssistantConversationWhereInput
  }

  export type AssistantMessageCountOrderByAggregateInput = {
    id?: SortOrder
    conversationId?: SortOrder
    role?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
  }

  export type AssistantMessageMaxOrderByAggregateInput = {
    id?: SortOrder
    conversationId?: SortOrder
    role?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
  }

  export type AssistantMessageMinOrderByAggregateInput = {
    id?: SortOrder
    conversationId?: SortOrder
    role?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
  }

  export type ArtworkCreateNestedManyWithoutArtistInput = {
    create?: XOR<ArtworkCreateWithoutArtistInput, ArtworkUncheckedCreateWithoutArtistInput> | ArtworkCreateWithoutArtistInput[] | ArtworkUncheckedCreateWithoutArtistInput[]
    connectOrCreate?: ArtworkCreateOrConnectWithoutArtistInput | ArtworkCreateOrConnectWithoutArtistInput[]
    createMany?: ArtworkCreateManyArtistInputEnvelope
    connect?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
  }

  export type ArtworkUncheckedCreateNestedManyWithoutArtistInput = {
    create?: XOR<ArtworkCreateWithoutArtistInput, ArtworkUncheckedCreateWithoutArtistInput> | ArtworkCreateWithoutArtistInput[] | ArtworkUncheckedCreateWithoutArtistInput[]
    connectOrCreate?: ArtworkCreateOrConnectWithoutArtistInput | ArtworkCreateOrConnectWithoutArtistInput[]
    createMany?: ArtworkCreateManyArtistInputEnvelope
    connect?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type ArtworkUpdateManyWithoutArtistNestedInput = {
    create?: XOR<ArtworkCreateWithoutArtistInput, ArtworkUncheckedCreateWithoutArtistInput> | ArtworkCreateWithoutArtistInput[] | ArtworkUncheckedCreateWithoutArtistInput[]
    connectOrCreate?: ArtworkCreateOrConnectWithoutArtistInput | ArtworkCreateOrConnectWithoutArtistInput[]
    upsert?: ArtworkUpsertWithWhereUniqueWithoutArtistInput | ArtworkUpsertWithWhereUniqueWithoutArtistInput[]
    createMany?: ArtworkCreateManyArtistInputEnvelope
    set?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    disconnect?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    delete?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    connect?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    update?: ArtworkUpdateWithWhereUniqueWithoutArtistInput | ArtworkUpdateWithWhereUniqueWithoutArtistInput[]
    updateMany?: ArtworkUpdateManyWithWhereWithoutArtistInput | ArtworkUpdateManyWithWhereWithoutArtistInput[]
    deleteMany?: ArtworkScalarWhereInput | ArtworkScalarWhereInput[]
  }

  export type ArtworkUncheckedUpdateManyWithoutArtistNestedInput = {
    create?: XOR<ArtworkCreateWithoutArtistInput, ArtworkUncheckedCreateWithoutArtistInput> | ArtworkCreateWithoutArtistInput[] | ArtworkUncheckedCreateWithoutArtistInput[]
    connectOrCreate?: ArtworkCreateOrConnectWithoutArtistInput | ArtworkCreateOrConnectWithoutArtistInput[]
    upsert?: ArtworkUpsertWithWhereUniqueWithoutArtistInput | ArtworkUpsertWithWhereUniqueWithoutArtistInput[]
    createMany?: ArtworkCreateManyArtistInputEnvelope
    set?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    disconnect?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    delete?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    connect?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    update?: ArtworkUpdateWithWhereUniqueWithoutArtistInput | ArtworkUpdateWithWhereUniqueWithoutArtistInput[]
    updateMany?: ArtworkUpdateManyWithWhereWithoutArtistInput | ArtworkUpdateManyWithWhereWithoutArtistInput[]
    deleteMany?: ArtworkScalarWhereInput | ArtworkScalarWhereInput[]
  }

  export type ArtistCreateNestedOneWithoutArtworksInput = {
    create?: XOR<ArtistCreateWithoutArtworksInput, ArtistUncheckedCreateWithoutArtworksInput>
    connectOrCreate?: ArtistCreateOrConnectWithoutArtworksInput
    connect?: ArtistWhereUniqueInput
  }

  export type MuseumRoomCreateNestedOneWithoutArtworksInput = {
    create?: XOR<MuseumRoomCreateWithoutArtworksInput, MuseumRoomUncheckedCreateWithoutArtworksInput>
    connectOrCreate?: MuseumRoomCreateOrConnectWithoutArtworksInput
    connect?: MuseumRoomWhereUniqueInput
  }

  export type MuseumCollectionCreateNestedOneWithoutArtworksInput = {
    create?: XOR<MuseumCollectionCreateWithoutArtworksInput, MuseumCollectionUncheckedCreateWithoutArtworksInput>
    connectOrCreate?: MuseumCollectionCreateOrConnectWithoutArtworksInput
    connect?: MuseumCollectionWhereUniqueInput
  }

  export type TourArtworkCreateNestedManyWithoutArtworkInput = {
    create?: XOR<TourArtworkCreateWithoutArtworkInput, TourArtworkUncheckedCreateWithoutArtworkInput> | TourArtworkCreateWithoutArtworkInput[] | TourArtworkUncheckedCreateWithoutArtworkInput[]
    connectOrCreate?: TourArtworkCreateOrConnectWithoutArtworkInput | TourArtworkCreateOrConnectWithoutArtworkInput[]
    createMany?: TourArtworkCreateManyArtworkInputEnvelope
    connect?: TourArtworkWhereUniqueInput | TourArtworkWhereUniqueInput[]
  }

  export type SavedArtworkCreateNestedManyWithoutArtworkInput = {
    create?: XOR<SavedArtworkCreateWithoutArtworkInput, SavedArtworkUncheckedCreateWithoutArtworkInput> | SavedArtworkCreateWithoutArtworkInput[] | SavedArtworkUncheckedCreateWithoutArtworkInput[]
    connectOrCreate?: SavedArtworkCreateOrConnectWithoutArtworkInput | SavedArtworkCreateOrConnectWithoutArtworkInput[]
    createMany?: SavedArtworkCreateManyArtworkInputEnvelope
    connect?: SavedArtworkWhereUniqueInput | SavedArtworkWhereUniqueInput[]
  }

  export type TourArtworkUncheckedCreateNestedManyWithoutArtworkInput = {
    create?: XOR<TourArtworkCreateWithoutArtworkInput, TourArtworkUncheckedCreateWithoutArtworkInput> | TourArtworkCreateWithoutArtworkInput[] | TourArtworkUncheckedCreateWithoutArtworkInput[]
    connectOrCreate?: TourArtworkCreateOrConnectWithoutArtworkInput | TourArtworkCreateOrConnectWithoutArtworkInput[]
    createMany?: TourArtworkCreateManyArtworkInputEnvelope
    connect?: TourArtworkWhereUniqueInput | TourArtworkWhereUniqueInput[]
  }

  export type SavedArtworkUncheckedCreateNestedManyWithoutArtworkInput = {
    create?: XOR<SavedArtworkCreateWithoutArtworkInput, SavedArtworkUncheckedCreateWithoutArtworkInput> | SavedArtworkCreateWithoutArtworkInput[] | SavedArtworkUncheckedCreateWithoutArtworkInput[]
    connectOrCreate?: SavedArtworkCreateOrConnectWithoutArtworkInput | SavedArtworkCreateOrConnectWithoutArtworkInput[]
    createMany?: SavedArtworkCreateManyArtworkInputEnvelope
    connect?: SavedArtworkWhereUniqueInput | SavedArtworkWhereUniqueInput[]
  }

  export type ArtistUpdateOneWithoutArtworksNestedInput = {
    create?: XOR<ArtistCreateWithoutArtworksInput, ArtistUncheckedCreateWithoutArtworksInput>
    connectOrCreate?: ArtistCreateOrConnectWithoutArtworksInput
    upsert?: ArtistUpsertWithoutArtworksInput
    disconnect?: ArtistWhereInput | boolean
    delete?: ArtistWhereInput | boolean
    connect?: ArtistWhereUniqueInput
    update?: XOR<XOR<ArtistUpdateToOneWithWhereWithoutArtworksInput, ArtistUpdateWithoutArtworksInput>, ArtistUncheckedUpdateWithoutArtworksInput>
  }

  export type MuseumRoomUpdateOneWithoutArtworksNestedInput = {
    create?: XOR<MuseumRoomCreateWithoutArtworksInput, MuseumRoomUncheckedCreateWithoutArtworksInput>
    connectOrCreate?: MuseumRoomCreateOrConnectWithoutArtworksInput
    upsert?: MuseumRoomUpsertWithoutArtworksInput
    disconnect?: MuseumRoomWhereInput | boolean
    delete?: MuseumRoomWhereInput | boolean
    connect?: MuseumRoomWhereUniqueInput
    update?: XOR<XOR<MuseumRoomUpdateToOneWithWhereWithoutArtworksInput, MuseumRoomUpdateWithoutArtworksInput>, MuseumRoomUncheckedUpdateWithoutArtworksInput>
  }

  export type MuseumCollectionUpdateOneWithoutArtworksNestedInput = {
    create?: XOR<MuseumCollectionCreateWithoutArtworksInput, MuseumCollectionUncheckedCreateWithoutArtworksInput>
    connectOrCreate?: MuseumCollectionCreateOrConnectWithoutArtworksInput
    upsert?: MuseumCollectionUpsertWithoutArtworksInput
    disconnect?: MuseumCollectionWhereInput | boolean
    delete?: MuseumCollectionWhereInput | boolean
    connect?: MuseumCollectionWhereUniqueInput
    update?: XOR<XOR<MuseumCollectionUpdateToOneWithWhereWithoutArtworksInput, MuseumCollectionUpdateWithoutArtworksInput>, MuseumCollectionUncheckedUpdateWithoutArtworksInput>
  }

  export type TourArtworkUpdateManyWithoutArtworkNestedInput = {
    create?: XOR<TourArtworkCreateWithoutArtworkInput, TourArtworkUncheckedCreateWithoutArtworkInput> | TourArtworkCreateWithoutArtworkInput[] | TourArtworkUncheckedCreateWithoutArtworkInput[]
    connectOrCreate?: TourArtworkCreateOrConnectWithoutArtworkInput | TourArtworkCreateOrConnectWithoutArtworkInput[]
    upsert?: TourArtworkUpsertWithWhereUniqueWithoutArtworkInput | TourArtworkUpsertWithWhereUniqueWithoutArtworkInput[]
    createMany?: TourArtworkCreateManyArtworkInputEnvelope
    set?: TourArtworkWhereUniqueInput | TourArtworkWhereUniqueInput[]
    disconnect?: TourArtworkWhereUniqueInput | TourArtworkWhereUniqueInput[]
    delete?: TourArtworkWhereUniqueInput | TourArtworkWhereUniqueInput[]
    connect?: TourArtworkWhereUniqueInput | TourArtworkWhereUniqueInput[]
    update?: TourArtworkUpdateWithWhereUniqueWithoutArtworkInput | TourArtworkUpdateWithWhereUniqueWithoutArtworkInput[]
    updateMany?: TourArtworkUpdateManyWithWhereWithoutArtworkInput | TourArtworkUpdateManyWithWhereWithoutArtworkInput[]
    deleteMany?: TourArtworkScalarWhereInput | TourArtworkScalarWhereInput[]
  }

  export type SavedArtworkUpdateManyWithoutArtworkNestedInput = {
    create?: XOR<SavedArtworkCreateWithoutArtworkInput, SavedArtworkUncheckedCreateWithoutArtworkInput> | SavedArtworkCreateWithoutArtworkInput[] | SavedArtworkUncheckedCreateWithoutArtworkInput[]
    connectOrCreate?: SavedArtworkCreateOrConnectWithoutArtworkInput | SavedArtworkCreateOrConnectWithoutArtworkInput[]
    upsert?: SavedArtworkUpsertWithWhereUniqueWithoutArtworkInput | SavedArtworkUpsertWithWhereUniqueWithoutArtworkInput[]
    createMany?: SavedArtworkCreateManyArtworkInputEnvelope
    set?: SavedArtworkWhereUniqueInput | SavedArtworkWhereUniqueInput[]
    disconnect?: SavedArtworkWhereUniqueInput | SavedArtworkWhereUniqueInput[]
    delete?: SavedArtworkWhereUniqueInput | SavedArtworkWhereUniqueInput[]
    connect?: SavedArtworkWhereUniqueInput | SavedArtworkWhereUniqueInput[]
    update?: SavedArtworkUpdateWithWhereUniqueWithoutArtworkInput | SavedArtworkUpdateWithWhereUniqueWithoutArtworkInput[]
    updateMany?: SavedArtworkUpdateManyWithWhereWithoutArtworkInput | SavedArtworkUpdateManyWithWhereWithoutArtworkInput[]
    deleteMany?: SavedArtworkScalarWhereInput | SavedArtworkScalarWhereInput[]
  }

  export type TourArtworkUncheckedUpdateManyWithoutArtworkNestedInput = {
    create?: XOR<TourArtworkCreateWithoutArtworkInput, TourArtworkUncheckedCreateWithoutArtworkInput> | TourArtworkCreateWithoutArtworkInput[] | TourArtworkUncheckedCreateWithoutArtworkInput[]
    connectOrCreate?: TourArtworkCreateOrConnectWithoutArtworkInput | TourArtworkCreateOrConnectWithoutArtworkInput[]
    upsert?: TourArtworkUpsertWithWhereUniqueWithoutArtworkInput | TourArtworkUpsertWithWhereUniqueWithoutArtworkInput[]
    createMany?: TourArtworkCreateManyArtworkInputEnvelope
    set?: TourArtworkWhereUniqueInput | TourArtworkWhereUniqueInput[]
    disconnect?: TourArtworkWhereUniqueInput | TourArtworkWhereUniqueInput[]
    delete?: TourArtworkWhereUniqueInput | TourArtworkWhereUniqueInput[]
    connect?: TourArtworkWhereUniqueInput | TourArtworkWhereUniqueInput[]
    update?: TourArtworkUpdateWithWhereUniqueWithoutArtworkInput | TourArtworkUpdateWithWhereUniqueWithoutArtworkInput[]
    updateMany?: TourArtworkUpdateManyWithWhereWithoutArtworkInput | TourArtworkUpdateManyWithWhereWithoutArtworkInput[]
    deleteMany?: TourArtworkScalarWhereInput | TourArtworkScalarWhereInput[]
  }

  export type SavedArtworkUncheckedUpdateManyWithoutArtworkNestedInput = {
    create?: XOR<SavedArtworkCreateWithoutArtworkInput, SavedArtworkUncheckedCreateWithoutArtworkInput> | SavedArtworkCreateWithoutArtworkInput[] | SavedArtworkUncheckedCreateWithoutArtworkInput[]
    connectOrCreate?: SavedArtworkCreateOrConnectWithoutArtworkInput | SavedArtworkCreateOrConnectWithoutArtworkInput[]
    upsert?: SavedArtworkUpsertWithWhereUniqueWithoutArtworkInput | SavedArtworkUpsertWithWhereUniqueWithoutArtworkInput[]
    createMany?: SavedArtworkCreateManyArtworkInputEnvelope
    set?: SavedArtworkWhereUniqueInput | SavedArtworkWhereUniqueInput[]
    disconnect?: SavedArtworkWhereUniqueInput | SavedArtworkWhereUniqueInput[]
    delete?: SavedArtworkWhereUniqueInput | SavedArtworkWhereUniqueInput[]
    connect?: SavedArtworkWhereUniqueInput | SavedArtworkWhereUniqueInput[]
    update?: SavedArtworkUpdateWithWhereUniqueWithoutArtworkInput | SavedArtworkUpdateWithWhereUniqueWithoutArtworkInput[]
    updateMany?: SavedArtworkUpdateManyWithWhereWithoutArtworkInput | SavedArtworkUpdateManyWithWhereWithoutArtworkInput[]
    deleteMany?: SavedArtworkScalarWhereInput | SavedArtworkScalarWhereInput[]
  }

  export type ArtworkCreateNestedManyWithoutRoomInput = {
    create?: XOR<ArtworkCreateWithoutRoomInput, ArtworkUncheckedCreateWithoutRoomInput> | ArtworkCreateWithoutRoomInput[] | ArtworkUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: ArtworkCreateOrConnectWithoutRoomInput | ArtworkCreateOrConnectWithoutRoomInput[]
    createMany?: ArtworkCreateManyRoomInputEnvelope
    connect?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
  }

  export type ArtworkUncheckedCreateNestedManyWithoutRoomInput = {
    create?: XOR<ArtworkCreateWithoutRoomInput, ArtworkUncheckedCreateWithoutRoomInput> | ArtworkCreateWithoutRoomInput[] | ArtworkUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: ArtworkCreateOrConnectWithoutRoomInput | ArtworkCreateOrConnectWithoutRoomInput[]
    createMany?: ArtworkCreateManyRoomInputEnvelope
    connect?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ArtworkUpdateManyWithoutRoomNestedInput = {
    create?: XOR<ArtworkCreateWithoutRoomInput, ArtworkUncheckedCreateWithoutRoomInput> | ArtworkCreateWithoutRoomInput[] | ArtworkUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: ArtworkCreateOrConnectWithoutRoomInput | ArtworkCreateOrConnectWithoutRoomInput[]
    upsert?: ArtworkUpsertWithWhereUniqueWithoutRoomInput | ArtworkUpsertWithWhereUniqueWithoutRoomInput[]
    createMany?: ArtworkCreateManyRoomInputEnvelope
    set?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    disconnect?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    delete?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    connect?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    update?: ArtworkUpdateWithWhereUniqueWithoutRoomInput | ArtworkUpdateWithWhereUniqueWithoutRoomInput[]
    updateMany?: ArtworkUpdateManyWithWhereWithoutRoomInput | ArtworkUpdateManyWithWhereWithoutRoomInput[]
    deleteMany?: ArtworkScalarWhereInput | ArtworkScalarWhereInput[]
  }

  export type ArtworkUncheckedUpdateManyWithoutRoomNestedInput = {
    create?: XOR<ArtworkCreateWithoutRoomInput, ArtworkUncheckedCreateWithoutRoomInput> | ArtworkCreateWithoutRoomInput[] | ArtworkUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: ArtworkCreateOrConnectWithoutRoomInput | ArtworkCreateOrConnectWithoutRoomInput[]
    upsert?: ArtworkUpsertWithWhereUniqueWithoutRoomInput | ArtworkUpsertWithWhereUniqueWithoutRoomInput[]
    createMany?: ArtworkCreateManyRoomInputEnvelope
    set?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    disconnect?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    delete?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    connect?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    update?: ArtworkUpdateWithWhereUniqueWithoutRoomInput | ArtworkUpdateWithWhereUniqueWithoutRoomInput[]
    updateMany?: ArtworkUpdateManyWithWhereWithoutRoomInput | ArtworkUpdateManyWithWhereWithoutRoomInput[]
    deleteMany?: ArtworkScalarWhereInput | ArtworkScalarWhereInput[]
  }

  export type ArtworkCreateNestedManyWithoutCollectionInput = {
    create?: XOR<ArtworkCreateWithoutCollectionInput, ArtworkUncheckedCreateWithoutCollectionInput> | ArtworkCreateWithoutCollectionInput[] | ArtworkUncheckedCreateWithoutCollectionInput[]
    connectOrCreate?: ArtworkCreateOrConnectWithoutCollectionInput | ArtworkCreateOrConnectWithoutCollectionInput[]
    createMany?: ArtworkCreateManyCollectionInputEnvelope
    connect?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
  }

  export type ArtworkUncheckedCreateNestedManyWithoutCollectionInput = {
    create?: XOR<ArtworkCreateWithoutCollectionInput, ArtworkUncheckedCreateWithoutCollectionInput> | ArtworkCreateWithoutCollectionInput[] | ArtworkUncheckedCreateWithoutCollectionInput[]
    connectOrCreate?: ArtworkCreateOrConnectWithoutCollectionInput | ArtworkCreateOrConnectWithoutCollectionInput[]
    createMany?: ArtworkCreateManyCollectionInputEnvelope
    connect?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
  }

  export type ArtworkUpdateManyWithoutCollectionNestedInput = {
    create?: XOR<ArtworkCreateWithoutCollectionInput, ArtworkUncheckedCreateWithoutCollectionInput> | ArtworkCreateWithoutCollectionInput[] | ArtworkUncheckedCreateWithoutCollectionInput[]
    connectOrCreate?: ArtworkCreateOrConnectWithoutCollectionInput | ArtworkCreateOrConnectWithoutCollectionInput[]
    upsert?: ArtworkUpsertWithWhereUniqueWithoutCollectionInput | ArtworkUpsertWithWhereUniqueWithoutCollectionInput[]
    createMany?: ArtworkCreateManyCollectionInputEnvelope
    set?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    disconnect?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    delete?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    connect?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    update?: ArtworkUpdateWithWhereUniqueWithoutCollectionInput | ArtworkUpdateWithWhereUniqueWithoutCollectionInput[]
    updateMany?: ArtworkUpdateManyWithWhereWithoutCollectionInput | ArtworkUpdateManyWithWhereWithoutCollectionInput[]
    deleteMany?: ArtworkScalarWhereInput | ArtworkScalarWhereInput[]
  }

  export type ArtworkUncheckedUpdateManyWithoutCollectionNestedInput = {
    create?: XOR<ArtworkCreateWithoutCollectionInput, ArtworkUncheckedCreateWithoutCollectionInput> | ArtworkCreateWithoutCollectionInput[] | ArtworkUncheckedCreateWithoutCollectionInput[]
    connectOrCreate?: ArtworkCreateOrConnectWithoutCollectionInput | ArtworkCreateOrConnectWithoutCollectionInput[]
    upsert?: ArtworkUpsertWithWhereUniqueWithoutCollectionInput | ArtworkUpsertWithWhereUniqueWithoutCollectionInput[]
    createMany?: ArtworkCreateManyCollectionInputEnvelope
    set?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    disconnect?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    delete?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    connect?: ArtworkWhereUniqueInput | ArtworkWhereUniqueInput[]
    update?: ArtworkUpdateWithWhereUniqueWithoutCollectionInput | ArtworkUpdateWithWhereUniqueWithoutCollectionInput[]
    updateMany?: ArtworkUpdateManyWithWhereWithoutCollectionInput | ArtworkUpdateManyWithWhereWithoutCollectionInput[]
    deleteMany?: ArtworkScalarWhereInput | ArtworkScalarWhereInput[]
  }

  export type TourArtworkCreateNestedManyWithoutTourInput = {
    create?: XOR<TourArtworkCreateWithoutTourInput, TourArtworkUncheckedCreateWithoutTourInput> | TourArtworkCreateWithoutTourInput[] | TourArtworkUncheckedCreateWithoutTourInput[]
    connectOrCreate?: TourArtworkCreateOrConnectWithoutTourInput | TourArtworkCreateOrConnectWithoutTourInput[]
    createMany?: TourArtworkCreateManyTourInputEnvelope
    connect?: TourArtworkWhereUniqueInput | TourArtworkWhereUniqueInput[]
  }

  export type SavedTourCreateNestedManyWithoutTourInput = {
    create?: XOR<SavedTourCreateWithoutTourInput, SavedTourUncheckedCreateWithoutTourInput> | SavedTourCreateWithoutTourInput[] | SavedTourUncheckedCreateWithoutTourInput[]
    connectOrCreate?: SavedTourCreateOrConnectWithoutTourInput | SavedTourCreateOrConnectWithoutTourInput[]
    createMany?: SavedTourCreateManyTourInputEnvelope
    connect?: SavedTourWhereUniqueInput | SavedTourWhereUniqueInput[]
  }

  export type TourArtworkUncheckedCreateNestedManyWithoutTourInput = {
    create?: XOR<TourArtworkCreateWithoutTourInput, TourArtworkUncheckedCreateWithoutTourInput> | TourArtworkCreateWithoutTourInput[] | TourArtworkUncheckedCreateWithoutTourInput[]
    connectOrCreate?: TourArtworkCreateOrConnectWithoutTourInput | TourArtworkCreateOrConnectWithoutTourInput[]
    createMany?: TourArtworkCreateManyTourInputEnvelope
    connect?: TourArtworkWhereUniqueInput | TourArtworkWhereUniqueInput[]
  }

  export type SavedTourUncheckedCreateNestedManyWithoutTourInput = {
    create?: XOR<SavedTourCreateWithoutTourInput, SavedTourUncheckedCreateWithoutTourInput> | SavedTourCreateWithoutTourInput[] | SavedTourUncheckedCreateWithoutTourInput[]
    connectOrCreate?: SavedTourCreateOrConnectWithoutTourInput | SavedTourCreateOrConnectWithoutTourInput[]
    createMany?: SavedTourCreateManyTourInputEnvelope
    connect?: SavedTourWhereUniqueInput | SavedTourWhereUniqueInput[]
  }

  export type TourArtworkUpdateManyWithoutTourNestedInput = {
    create?: XOR<TourArtworkCreateWithoutTourInput, TourArtworkUncheckedCreateWithoutTourInput> | TourArtworkCreateWithoutTourInput[] | TourArtworkUncheckedCreateWithoutTourInput[]
    connectOrCreate?: TourArtworkCreateOrConnectWithoutTourInput | TourArtworkCreateOrConnectWithoutTourInput[]
    upsert?: TourArtworkUpsertWithWhereUniqueWithoutTourInput | TourArtworkUpsertWithWhereUniqueWithoutTourInput[]
    createMany?: TourArtworkCreateManyTourInputEnvelope
    set?: TourArtworkWhereUniqueInput | TourArtworkWhereUniqueInput[]
    disconnect?: TourArtworkWhereUniqueInput | TourArtworkWhereUniqueInput[]
    delete?: TourArtworkWhereUniqueInput | TourArtworkWhereUniqueInput[]
    connect?: TourArtworkWhereUniqueInput | TourArtworkWhereUniqueInput[]
    update?: TourArtworkUpdateWithWhereUniqueWithoutTourInput | TourArtworkUpdateWithWhereUniqueWithoutTourInput[]
    updateMany?: TourArtworkUpdateManyWithWhereWithoutTourInput | TourArtworkUpdateManyWithWhereWithoutTourInput[]
    deleteMany?: TourArtworkScalarWhereInput | TourArtworkScalarWhereInput[]
  }

  export type SavedTourUpdateManyWithoutTourNestedInput = {
    create?: XOR<SavedTourCreateWithoutTourInput, SavedTourUncheckedCreateWithoutTourInput> | SavedTourCreateWithoutTourInput[] | SavedTourUncheckedCreateWithoutTourInput[]
    connectOrCreate?: SavedTourCreateOrConnectWithoutTourInput | SavedTourCreateOrConnectWithoutTourInput[]
    upsert?: SavedTourUpsertWithWhereUniqueWithoutTourInput | SavedTourUpsertWithWhereUniqueWithoutTourInput[]
    createMany?: SavedTourCreateManyTourInputEnvelope
    set?: SavedTourWhereUniqueInput | SavedTourWhereUniqueInput[]
    disconnect?: SavedTourWhereUniqueInput | SavedTourWhereUniqueInput[]
    delete?: SavedTourWhereUniqueInput | SavedTourWhereUniqueInput[]
    connect?: SavedTourWhereUniqueInput | SavedTourWhereUniqueInput[]
    update?: SavedTourUpdateWithWhereUniqueWithoutTourInput | SavedTourUpdateWithWhereUniqueWithoutTourInput[]
    updateMany?: SavedTourUpdateManyWithWhereWithoutTourInput | SavedTourUpdateManyWithWhereWithoutTourInput[]
    deleteMany?: SavedTourScalarWhereInput | SavedTourScalarWhereInput[]
  }

  export type TourArtworkUncheckedUpdateManyWithoutTourNestedInput = {
    create?: XOR<TourArtworkCreateWithoutTourInput, TourArtworkUncheckedCreateWithoutTourInput> | TourArtworkCreateWithoutTourInput[] | TourArtworkUncheckedCreateWithoutTourInput[]
    connectOrCreate?: TourArtworkCreateOrConnectWithoutTourInput | TourArtworkCreateOrConnectWithoutTourInput[]
    upsert?: TourArtworkUpsertWithWhereUniqueWithoutTourInput | TourArtworkUpsertWithWhereUniqueWithoutTourInput[]
    createMany?: TourArtworkCreateManyTourInputEnvelope
    set?: TourArtworkWhereUniqueInput | TourArtworkWhereUniqueInput[]
    disconnect?: TourArtworkWhereUniqueInput | TourArtworkWhereUniqueInput[]
    delete?: TourArtworkWhereUniqueInput | TourArtworkWhereUniqueInput[]
    connect?: TourArtworkWhereUniqueInput | TourArtworkWhereUniqueInput[]
    update?: TourArtworkUpdateWithWhereUniqueWithoutTourInput | TourArtworkUpdateWithWhereUniqueWithoutTourInput[]
    updateMany?: TourArtworkUpdateManyWithWhereWithoutTourInput | TourArtworkUpdateManyWithWhereWithoutTourInput[]
    deleteMany?: TourArtworkScalarWhereInput | TourArtworkScalarWhereInput[]
  }

  export type SavedTourUncheckedUpdateManyWithoutTourNestedInput = {
    create?: XOR<SavedTourCreateWithoutTourInput, SavedTourUncheckedCreateWithoutTourInput> | SavedTourCreateWithoutTourInput[] | SavedTourUncheckedCreateWithoutTourInput[]
    connectOrCreate?: SavedTourCreateOrConnectWithoutTourInput | SavedTourCreateOrConnectWithoutTourInput[]
    upsert?: SavedTourUpsertWithWhereUniqueWithoutTourInput | SavedTourUpsertWithWhereUniqueWithoutTourInput[]
    createMany?: SavedTourCreateManyTourInputEnvelope
    set?: SavedTourWhereUniqueInput | SavedTourWhereUniqueInput[]
    disconnect?: SavedTourWhereUniqueInput | SavedTourWhereUniqueInput[]
    delete?: SavedTourWhereUniqueInput | SavedTourWhereUniqueInput[]
    connect?: SavedTourWhereUniqueInput | SavedTourWhereUniqueInput[]
    update?: SavedTourUpdateWithWhereUniqueWithoutTourInput | SavedTourUpdateWithWhereUniqueWithoutTourInput[]
    updateMany?: SavedTourUpdateManyWithWhereWithoutTourInput | SavedTourUpdateManyWithWhereWithoutTourInput[]
    deleteMany?: SavedTourScalarWhereInput | SavedTourScalarWhereInput[]
  }

  export type TourCreateNestedOneWithoutArtworksInput = {
    create?: XOR<TourCreateWithoutArtworksInput, TourUncheckedCreateWithoutArtworksInput>
    connectOrCreate?: TourCreateOrConnectWithoutArtworksInput
    connect?: TourWhereUniqueInput
  }

  export type ArtworkCreateNestedOneWithoutToursInput = {
    create?: XOR<ArtworkCreateWithoutToursInput, ArtworkUncheckedCreateWithoutToursInput>
    connectOrCreate?: ArtworkCreateOrConnectWithoutToursInput
    connect?: ArtworkWhereUniqueInput
  }

  export type TourUpdateOneRequiredWithoutArtworksNestedInput = {
    create?: XOR<TourCreateWithoutArtworksInput, TourUncheckedCreateWithoutArtworksInput>
    connectOrCreate?: TourCreateOrConnectWithoutArtworksInput
    upsert?: TourUpsertWithoutArtworksInput
    connect?: TourWhereUniqueInput
    update?: XOR<XOR<TourUpdateToOneWithWhereWithoutArtworksInput, TourUpdateWithoutArtworksInput>, TourUncheckedUpdateWithoutArtworksInput>
  }

  export type ArtworkUpdateOneRequiredWithoutToursNestedInput = {
    create?: XOR<ArtworkCreateWithoutToursInput, ArtworkUncheckedCreateWithoutToursInput>
    connectOrCreate?: ArtworkCreateOrConnectWithoutToursInput
    upsert?: ArtworkUpsertWithoutToursInput
    connect?: ArtworkWhereUniqueInput
    update?: XOR<XOR<ArtworkUpdateToOneWithWhereWithoutToursInput, ArtworkUpdateWithoutToursInput>, ArtworkUncheckedUpdateWithoutToursInput>
  }

  export type SavedArtworkCreateNestedManyWithoutUserInput = {
    create?: XOR<SavedArtworkCreateWithoutUserInput, SavedArtworkUncheckedCreateWithoutUserInput> | SavedArtworkCreateWithoutUserInput[] | SavedArtworkUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SavedArtworkCreateOrConnectWithoutUserInput | SavedArtworkCreateOrConnectWithoutUserInput[]
    createMany?: SavedArtworkCreateManyUserInputEnvelope
    connect?: SavedArtworkWhereUniqueInput | SavedArtworkWhereUniqueInput[]
  }

  export type SavedTourCreateNestedManyWithoutUserInput = {
    create?: XOR<SavedTourCreateWithoutUserInput, SavedTourUncheckedCreateWithoutUserInput> | SavedTourCreateWithoutUserInput[] | SavedTourUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SavedTourCreateOrConnectWithoutUserInput | SavedTourCreateOrConnectWithoutUserInput[]
    createMany?: SavedTourCreateManyUserInputEnvelope
    connect?: SavedTourWhereUniqueInput | SavedTourWhereUniqueInput[]
  }

  export type AssistantConversationCreateNestedManyWithoutUserInput = {
    create?: XOR<AssistantConversationCreateWithoutUserInput, AssistantConversationUncheckedCreateWithoutUserInput> | AssistantConversationCreateWithoutUserInput[] | AssistantConversationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AssistantConversationCreateOrConnectWithoutUserInput | AssistantConversationCreateOrConnectWithoutUserInput[]
    createMany?: AssistantConversationCreateManyUserInputEnvelope
    connect?: AssistantConversationWhereUniqueInput | AssistantConversationWhereUniqueInput[]
  }

  export type SavedArtworkUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<SavedArtworkCreateWithoutUserInput, SavedArtworkUncheckedCreateWithoutUserInput> | SavedArtworkCreateWithoutUserInput[] | SavedArtworkUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SavedArtworkCreateOrConnectWithoutUserInput | SavedArtworkCreateOrConnectWithoutUserInput[]
    createMany?: SavedArtworkCreateManyUserInputEnvelope
    connect?: SavedArtworkWhereUniqueInput | SavedArtworkWhereUniqueInput[]
  }

  export type SavedTourUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<SavedTourCreateWithoutUserInput, SavedTourUncheckedCreateWithoutUserInput> | SavedTourCreateWithoutUserInput[] | SavedTourUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SavedTourCreateOrConnectWithoutUserInput | SavedTourCreateOrConnectWithoutUserInput[]
    createMany?: SavedTourCreateManyUserInputEnvelope
    connect?: SavedTourWhereUniqueInput | SavedTourWhereUniqueInput[]
  }

  export type AssistantConversationUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<AssistantConversationCreateWithoutUserInput, AssistantConversationUncheckedCreateWithoutUserInput> | AssistantConversationCreateWithoutUserInput[] | AssistantConversationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AssistantConversationCreateOrConnectWithoutUserInput | AssistantConversationCreateOrConnectWithoutUserInput[]
    createMany?: AssistantConversationCreateManyUserInputEnvelope
    connect?: AssistantConversationWhereUniqueInput | AssistantConversationWhereUniqueInput[]
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type SavedArtworkUpdateManyWithoutUserNestedInput = {
    create?: XOR<SavedArtworkCreateWithoutUserInput, SavedArtworkUncheckedCreateWithoutUserInput> | SavedArtworkCreateWithoutUserInput[] | SavedArtworkUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SavedArtworkCreateOrConnectWithoutUserInput | SavedArtworkCreateOrConnectWithoutUserInput[]
    upsert?: SavedArtworkUpsertWithWhereUniqueWithoutUserInput | SavedArtworkUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SavedArtworkCreateManyUserInputEnvelope
    set?: SavedArtworkWhereUniqueInput | SavedArtworkWhereUniqueInput[]
    disconnect?: SavedArtworkWhereUniqueInput | SavedArtworkWhereUniqueInput[]
    delete?: SavedArtworkWhereUniqueInput | SavedArtworkWhereUniqueInput[]
    connect?: SavedArtworkWhereUniqueInput | SavedArtworkWhereUniqueInput[]
    update?: SavedArtworkUpdateWithWhereUniqueWithoutUserInput | SavedArtworkUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SavedArtworkUpdateManyWithWhereWithoutUserInput | SavedArtworkUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SavedArtworkScalarWhereInput | SavedArtworkScalarWhereInput[]
  }

  export type SavedTourUpdateManyWithoutUserNestedInput = {
    create?: XOR<SavedTourCreateWithoutUserInput, SavedTourUncheckedCreateWithoutUserInput> | SavedTourCreateWithoutUserInput[] | SavedTourUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SavedTourCreateOrConnectWithoutUserInput | SavedTourCreateOrConnectWithoutUserInput[]
    upsert?: SavedTourUpsertWithWhereUniqueWithoutUserInput | SavedTourUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SavedTourCreateManyUserInputEnvelope
    set?: SavedTourWhereUniqueInput | SavedTourWhereUniqueInput[]
    disconnect?: SavedTourWhereUniqueInput | SavedTourWhereUniqueInput[]
    delete?: SavedTourWhereUniqueInput | SavedTourWhereUniqueInput[]
    connect?: SavedTourWhereUniqueInput | SavedTourWhereUniqueInput[]
    update?: SavedTourUpdateWithWhereUniqueWithoutUserInput | SavedTourUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SavedTourUpdateManyWithWhereWithoutUserInput | SavedTourUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SavedTourScalarWhereInput | SavedTourScalarWhereInput[]
  }

  export type AssistantConversationUpdateManyWithoutUserNestedInput = {
    create?: XOR<AssistantConversationCreateWithoutUserInput, AssistantConversationUncheckedCreateWithoutUserInput> | AssistantConversationCreateWithoutUserInput[] | AssistantConversationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AssistantConversationCreateOrConnectWithoutUserInput | AssistantConversationCreateOrConnectWithoutUserInput[]
    upsert?: AssistantConversationUpsertWithWhereUniqueWithoutUserInput | AssistantConversationUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AssistantConversationCreateManyUserInputEnvelope
    set?: AssistantConversationWhereUniqueInput | AssistantConversationWhereUniqueInput[]
    disconnect?: AssistantConversationWhereUniqueInput | AssistantConversationWhereUniqueInput[]
    delete?: AssistantConversationWhereUniqueInput | AssistantConversationWhereUniqueInput[]
    connect?: AssistantConversationWhereUniqueInput | AssistantConversationWhereUniqueInput[]
    update?: AssistantConversationUpdateWithWhereUniqueWithoutUserInput | AssistantConversationUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AssistantConversationUpdateManyWithWhereWithoutUserInput | AssistantConversationUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AssistantConversationScalarWhereInput | AssistantConversationScalarWhereInput[]
  }

  export type SavedArtworkUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<SavedArtworkCreateWithoutUserInput, SavedArtworkUncheckedCreateWithoutUserInput> | SavedArtworkCreateWithoutUserInput[] | SavedArtworkUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SavedArtworkCreateOrConnectWithoutUserInput | SavedArtworkCreateOrConnectWithoutUserInput[]
    upsert?: SavedArtworkUpsertWithWhereUniqueWithoutUserInput | SavedArtworkUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SavedArtworkCreateManyUserInputEnvelope
    set?: SavedArtworkWhereUniqueInput | SavedArtworkWhereUniqueInput[]
    disconnect?: SavedArtworkWhereUniqueInput | SavedArtworkWhereUniqueInput[]
    delete?: SavedArtworkWhereUniqueInput | SavedArtworkWhereUniqueInput[]
    connect?: SavedArtworkWhereUniqueInput | SavedArtworkWhereUniqueInput[]
    update?: SavedArtworkUpdateWithWhereUniqueWithoutUserInput | SavedArtworkUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SavedArtworkUpdateManyWithWhereWithoutUserInput | SavedArtworkUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SavedArtworkScalarWhereInput | SavedArtworkScalarWhereInput[]
  }

  export type SavedTourUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<SavedTourCreateWithoutUserInput, SavedTourUncheckedCreateWithoutUserInput> | SavedTourCreateWithoutUserInput[] | SavedTourUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SavedTourCreateOrConnectWithoutUserInput | SavedTourCreateOrConnectWithoutUserInput[]
    upsert?: SavedTourUpsertWithWhereUniqueWithoutUserInput | SavedTourUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SavedTourCreateManyUserInputEnvelope
    set?: SavedTourWhereUniqueInput | SavedTourWhereUniqueInput[]
    disconnect?: SavedTourWhereUniqueInput | SavedTourWhereUniqueInput[]
    delete?: SavedTourWhereUniqueInput | SavedTourWhereUniqueInput[]
    connect?: SavedTourWhereUniqueInput | SavedTourWhereUniqueInput[]
    update?: SavedTourUpdateWithWhereUniqueWithoutUserInput | SavedTourUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SavedTourUpdateManyWithWhereWithoutUserInput | SavedTourUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SavedTourScalarWhereInput | SavedTourScalarWhereInput[]
  }

  export type AssistantConversationUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<AssistantConversationCreateWithoutUserInput, AssistantConversationUncheckedCreateWithoutUserInput> | AssistantConversationCreateWithoutUserInput[] | AssistantConversationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AssistantConversationCreateOrConnectWithoutUserInput | AssistantConversationCreateOrConnectWithoutUserInput[]
    upsert?: AssistantConversationUpsertWithWhereUniqueWithoutUserInput | AssistantConversationUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AssistantConversationCreateManyUserInputEnvelope
    set?: AssistantConversationWhereUniqueInput | AssistantConversationWhereUniqueInput[]
    disconnect?: AssistantConversationWhereUniqueInput | AssistantConversationWhereUniqueInput[]
    delete?: AssistantConversationWhereUniqueInput | AssistantConversationWhereUniqueInput[]
    connect?: AssistantConversationWhereUniqueInput | AssistantConversationWhereUniqueInput[]
    update?: AssistantConversationUpdateWithWhereUniqueWithoutUserInput | AssistantConversationUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AssistantConversationUpdateManyWithWhereWithoutUserInput | AssistantConversationUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AssistantConversationScalarWhereInput | AssistantConversationScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutSavedArtworksInput = {
    create?: XOR<UserCreateWithoutSavedArtworksInput, UserUncheckedCreateWithoutSavedArtworksInput>
    connectOrCreate?: UserCreateOrConnectWithoutSavedArtworksInput
    connect?: UserWhereUniqueInput
  }

  export type ArtworkCreateNestedOneWithoutSavedByInput = {
    create?: XOR<ArtworkCreateWithoutSavedByInput, ArtworkUncheckedCreateWithoutSavedByInput>
    connectOrCreate?: ArtworkCreateOrConnectWithoutSavedByInput
    connect?: ArtworkWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutSavedArtworksNestedInput = {
    create?: XOR<UserCreateWithoutSavedArtworksInput, UserUncheckedCreateWithoutSavedArtworksInput>
    connectOrCreate?: UserCreateOrConnectWithoutSavedArtworksInput
    upsert?: UserUpsertWithoutSavedArtworksInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutSavedArtworksInput, UserUpdateWithoutSavedArtworksInput>, UserUncheckedUpdateWithoutSavedArtworksInput>
  }

  export type ArtworkUpdateOneRequiredWithoutSavedByNestedInput = {
    create?: XOR<ArtworkCreateWithoutSavedByInput, ArtworkUncheckedCreateWithoutSavedByInput>
    connectOrCreate?: ArtworkCreateOrConnectWithoutSavedByInput
    upsert?: ArtworkUpsertWithoutSavedByInput
    connect?: ArtworkWhereUniqueInput
    update?: XOR<XOR<ArtworkUpdateToOneWithWhereWithoutSavedByInput, ArtworkUpdateWithoutSavedByInput>, ArtworkUncheckedUpdateWithoutSavedByInput>
  }

  export type UserCreateNestedOneWithoutSavedToursInput = {
    create?: XOR<UserCreateWithoutSavedToursInput, UserUncheckedCreateWithoutSavedToursInput>
    connectOrCreate?: UserCreateOrConnectWithoutSavedToursInput
    connect?: UserWhereUniqueInput
  }

  export type TourCreateNestedOneWithoutSavedByInput = {
    create?: XOR<TourCreateWithoutSavedByInput, TourUncheckedCreateWithoutSavedByInput>
    connectOrCreate?: TourCreateOrConnectWithoutSavedByInput
    connect?: TourWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutSavedToursNestedInput = {
    create?: XOR<UserCreateWithoutSavedToursInput, UserUncheckedCreateWithoutSavedToursInput>
    connectOrCreate?: UserCreateOrConnectWithoutSavedToursInput
    upsert?: UserUpsertWithoutSavedToursInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutSavedToursInput, UserUpdateWithoutSavedToursInput>, UserUncheckedUpdateWithoutSavedToursInput>
  }

  export type TourUpdateOneRequiredWithoutSavedByNestedInput = {
    create?: XOR<TourCreateWithoutSavedByInput, TourUncheckedCreateWithoutSavedByInput>
    connectOrCreate?: TourCreateOrConnectWithoutSavedByInput
    upsert?: TourUpsertWithoutSavedByInput
    connect?: TourWhereUniqueInput
    update?: XOR<XOR<TourUpdateToOneWithWhereWithoutSavedByInput, TourUpdateWithoutSavedByInput>, TourUncheckedUpdateWithoutSavedByInput>
  }

  export type UserCreateNestedOneWithoutConversationsInput = {
    create?: XOR<UserCreateWithoutConversationsInput, UserUncheckedCreateWithoutConversationsInput>
    connectOrCreate?: UserCreateOrConnectWithoutConversationsInput
    connect?: UserWhereUniqueInput
  }

  export type AssistantMessageCreateNestedManyWithoutConversationInput = {
    create?: XOR<AssistantMessageCreateWithoutConversationInput, AssistantMessageUncheckedCreateWithoutConversationInput> | AssistantMessageCreateWithoutConversationInput[] | AssistantMessageUncheckedCreateWithoutConversationInput[]
    connectOrCreate?: AssistantMessageCreateOrConnectWithoutConversationInput | AssistantMessageCreateOrConnectWithoutConversationInput[]
    createMany?: AssistantMessageCreateManyConversationInputEnvelope
    connect?: AssistantMessageWhereUniqueInput | AssistantMessageWhereUniqueInput[]
  }

  export type AssistantMessageUncheckedCreateNestedManyWithoutConversationInput = {
    create?: XOR<AssistantMessageCreateWithoutConversationInput, AssistantMessageUncheckedCreateWithoutConversationInput> | AssistantMessageCreateWithoutConversationInput[] | AssistantMessageUncheckedCreateWithoutConversationInput[]
    connectOrCreate?: AssistantMessageCreateOrConnectWithoutConversationInput | AssistantMessageCreateOrConnectWithoutConversationInput[]
    createMany?: AssistantMessageCreateManyConversationInputEnvelope
    connect?: AssistantMessageWhereUniqueInput | AssistantMessageWhereUniqueInput[]
  }

  export type UserUpdateOneRequiredWithoutConversationsNestedInput = {
    create?: XOR<UserCreateWithoutConversationsInput, UserUncheckedCreateWithoutConversationsInput>
    connectOrCreate?: UserCreateOrConnectWithoutConversationsInput
    upsert?: UserUpsertWithoutConversationsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutConversationsInput, UserUpdateWithoutConversationsInput>, UserUncheckedUpdateWithoutConversationsInput>
  }

  export type AssistantMessageUpdateManyWithoutConversationNestedInput = {
    create?: XOR<AssistantMessageCreateWithoutConversationInput, AssistantMessageUncheckedCreateWithoutConversationInput> | AssistantMessageCreateWithoutConversationInput[] | AssistantMessageUncheckedCreateWithoutConversationInput[]
    connectOrCreate?: AssistantMessageCreateOrConnectWithoutConversationInput | AssistantMessageCreateOrConnectWithoutConversationInput[]
    upsert?: AssistantMessageUpsertWithWhereUniqueWithoutConversationInput | AssistantMessageUpsertWithWhereUniqueWithoutConversationInput[]
    createMany?: AssistantMessageCreateManyConversationInputEnvelope
    set?: AssistantMessageWhereUniqueInput | AssistantMessageWhereUniqueInput[]
    disconnect?: AssistantMessageWhereUniqueInput | AssistantMessageWhereUniqueInput[]
    delete?: AssistantMessageWhereUniqueInput | AssistantMessageWhereUniqueInput[]
    connect?: AssistantMessageWhereUniqueInput | AssistantMessageWhereUniqueInput[]
    update?: AssistantMessageUpdateWithWhereUniqueWithoutConversationInput | AssistantMessageUpdateWithWhereUniqueWithoutConversationInput[]
    updateMany?: AssistantMessageUpdateManyWithWhereWithoutConversationInput | AssistantMessageUpdateManyWithWhereWithoutConversationInput[]
    deleteMany?: AssistantMessageScalarWhereInput | AssistantMessageScalarWhereInput[]
  }

  export type AssistantMessageUncheckedUpdateManyWithoutConversationNestedInput = {
    create?: XOR<AssistantMessageCreateWithoutConversationInput, AssistantMessageUncheckedCreateWithoutConversationInput> | AssistantMessageCreateWithoutConversationInput[] | AssistantMessageUncheckedCreateWithoutConversationInput[]
    connectOrCreate?: AssistantMessageCreateOrConnectWithoutConversationInput | AssistantMessageCreateOrConnectWithoutConversationInput[]
    upsert?: AssistantMessageUpsertWithWhereUniqueWithoutConversationInput | AssistantMessageUpsertWithWhereUniqueWithoutConversationInput[]
    createMany?: AssistantMessageCreateManyConversationInputEnvelope
    set?: AssistantMessageWhereUniqueInput | AssistantMessageWhereUniqueInput[]
    disconnect?: AssistantMessageWhereUniqueInput | AssistantMessageWhereUniqueInput[]
    delete?: AssistantMessageWhereUniqueInput | AssistantMessageWhereUniqueInput[]
    connect?: AssistantMessageWhereUniqueInput | AssistantMessageWhereUniqueInput[]
    update?: AssistantMessageUpdateWithWhereUniqueWithoutConversationInput | AssistantMessageUpdateWithWhereUniqueWithoutConversationInput[]
    updateMany?: AssistantMessageUpdateManyWithWhereWithoutConversationInput | AssistantMessageUpdateManyWithWhereWithoutConversationInput[]
    deleteMany?: AssistantMessageScalarWhereInput | AssistantMessageScalarWhereInput[]
  }

  export type AssistantConversationCreateNestedOneWithoutMessagesInput = {
    create?: XOR<AssistantConversationCreateWithoutMessagesInput, AssistantConversationUncheckedCreateWithoutMessagesInput>
    connectOrCreate?: AssistantConversationCreateOrConnectWithoutMessagesInput
    connect?: AssistantConversationWhereUniqueInput
  }

  export type AssistantConversationUpdateOneRequiredWithoutMessagesNestedInput = {
    create?: XOR<AssistantConversationCreateWithoutMessagesInput, AssistantConversationUncheckedCreateWithoutMessagesInput>
    connectOrCreate?: AssistantConversationCreateOrConnectWithoutMessagesInput
    upsert?: AssistantConversationUpsertWithoutMessagesInput
    connect?: AssistantConversationWhereUniqueInput
    update?: XOR<XOR<AssistantConversationUpdateToOneWithWhereWithoutMessagesInput, AssistantConversationUpdateWithoutMessagesInput>, AssistantConversationUncheckedUpdateWithoutMessagesInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type ArtworkCreateWithoutArtistInput = {
    id: string
    title: string
    imageUrl?: string | null
    year?: string | null
    medium?: string | null
    dimensions?: string | null
    description?: string | null
    audioUrl?: string | null
    qrCode?: string | null
    room?: MuseumRoomCreateNestedOneWithoutArtworksInput
    collection?: MuseumCollectionCreateNestedOneWithoutArtworksInput
    tours?: TourArtworkCreateNestedManyWithoutArtworkInput
    savedBy?: SavedArtworkCreateNestedManyWithoutArtworkInput
  }

  export type ArtworkUncheckedCreateWithoutArtistInput = {
    id: string
    title: string
    imageUrl?: string | null
    roomId?: string | null
    collectionId?: string | null
    year?: string | null
    medium?: string | null
    dimensions?: string | null
    description?: string | null
    audioUrl?: string | null
    qrCode?: string | null
    tours?: TourArtworkUncheckedCreateNestedManyWithoutArtworkInput
    savedBy?: SavedArtworkUncheckedCreateNestedManyWithoutArtworkInput
  }

  export type ArtworkCreateOrConnectWithoutArtistInput = {
    where: ArtworkWhereUniqueInput
    create: XOR<ArtworkCreateWithoutArtistInput, ArtworkUncheckedCreateWithoutArtistInput>
  }

  export type ArtworkCreateManyArtistInputEnvelope = {
    data: ArtworkCreateManyArtistInput | ArtworkCreateManyArtistInput[]
    skipDuplicates?: boolean
  }

  export type ArtworkUpsertWithWhereUniqueWithoutArtistInput = {
    where: ArtworkWhereUniqueInput
    update: XOR<ArtworkUpdateWithoutArtistInput, ArtworkUncheckedUpdateWithoutArtistInput>
    create: XOR<ArtworkCreateWithoutArtistInput, ArtworkUncheckedCreateWithoutArtistInput>
  }

  export type ArtworkUpdateWithWhereUniqueWithoutArtistInput = {
    where: ArtworkWhereUniqueInput
    data: XOR<ArtworkUpdateWithoutArtistInput, ArtworkUncheckedUpdateWithoutArtistInput>
  }

  export type ArtworkUpdateManyWithWhereWithoutArtistInput = {
    where: ArtworkScalarWhereInput
    data: XOR<ArtworkUpdateManyMutationInput, ArtworkUncheckedUpdateManyWithoutArtistInput>
  }

  export type ArtworkScalarWhereInput = {
    AND?: ArtworkScalarWhereInput | ArtworkScalarWhereInput[]
    OR?: ArtworkScalarWhereInput[]
    NOT?: ArtworkScalarWhereInput | ArtworkScalarWhereInput[]
    id?: StringFilter<"Artwork"> | string
    title?: StringFilter<"Artwork"> | string
    imageUrl?: StringNullableFilter<"Artwork"> | string | null
    artistId?: StringNullableFilter<"Artwork"> | string | null
    roomId?: StringNullableFilter<"Artwork"> | string | null
    collectionId?: StringNullableFilter<"Artwork"> | string | null
    year?: StringNullableFilter<"Artwork"> | string | null
    medium?: StringNullableFilter<"Artwork"> | string | null
    dimensions?: StringNullableFilter<"Artwork"> | string | null
    description?: StringNullableFilter<"Artwork"> | string | null
    audioUrl?: StringNullableFilter<"Artwork"> | string | null
    qrCode?: StringNullableFilter<"Artwork"> | string | null
  }

  export type ArtistCreateWithoutArtworksInput = {
    id: string
    name: string
    birthYear?: number | null
    deathYear?: number | null
    nationality?: string | null
    biography?: string | null
    portraitImageUrl?: string | null
  }

  export type ArtistUncheckedCreateWithoutArtworksInput = {
    id: string
    name: string
    birthYear?: number | null
    deathYear?: number | null
    nationality?: string | null
    biography?: string | null
    portraitImageUrl?: string | null
  }

  export type ArtistCreateOrConnectWithoutArtworksInput = {
    where: ArtistWhereUniqueInput
    create: XOR<ArtistCreateWithoutArtworksInput, ArtistUncheckedCreateWithoutArtworksInput>
  }

  export type MuseumRoomCreateWithoutArtworksInput = {
    id: string
    roomNumber: string
    title: string
    building: string
    floor: number
    description?: string | null
    mapX: number
    mapY: number
    mapWidth: number
    mapHeight: number
  }

  export type MuseumRoomUncheckedCreateWithoutArtworksInput = {
    id: string
    roomNumber: string
    title: string
    building: string
    floor: number
    description?: string | null
    mapX: number
    mapY: number
    mapWidth: number
    mapHeight: number
  }

  export type MuseumRoomCreateOrConnectWithoutArtworksInput = {
    where: MuseumRoomWhereUniqueInput
    create: XOR<MuseumRoomCreateWithoutArtworksInput, MuseumRoomUncheckedCreateWithoutArtworksInput>
  }

  export type MuseumCollectionCreateWithoutArtworksInput = {
    id: string
    title: string
    description?: string | null
    coverImageUrl?: string | null
  }

  export type MuseumCollectionUncheckedCreateWithoutArtworksInput = {
    id: string
    title: string
    description?: string | null
    coverImageUrl?: string | null
  }

  export type MuseumCollectionCreateOrConnectWithoutArtworksInput = {
    where: MuseumCollectionWhereUniqueInput
    create: XOR<MuseumCollectionCreateWithoutArtworksInput, MuseumCollectionUncheckedCreateWithoutArtworksInput>
  }

  export type TourArtworkCreateWithoutArtworkInput = {
    order?: number | null
    tour: TourCreateNestedOneWithoutArtworksInput
  }

  export type TourArtworkUncheckedCreateWithoutArtworkInput = {
    tourId: string
    order?: number | null
  }

  export type TourArtworkCreateOrConnectWithoutArtworkInput = {
    where: TourArtworkWhereUniqueInput
    create: XOR<TourArtworkCreateWithoutArtworkInput, TourArtworkUncheckedCreateWithoutArtworkInput>
  }

  export type TourArtworkCreateManyArtworkInputEnvelope = {
    data: TourArtworkCreateManyArtworkInput | TourArtworkCreateManyArtworkInput[]
    skipDuplicates?: boolean
  }

  export type SavedArtworkCreateWithoutArtworkInput = {
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutSavedArtworksInput
  }

  export type SavedArtworkUncheckedCreateWithoutArtworkInput = {
    userId: string
    createdAt?: Date | string
  }

  export type SavedArtworkCreateOrConnectWithoutArtworkInput = {
    where: SavedArtworkWhereUniqueInput
    create: XOR<SavedArtworkCreateWithoutArtworkInput, SavedArtworkUncheckedCreateWithoutArtworkInput>
  }

  export type SavedArtworkCreateManyArtworkInputEnvelope = {
    data: SavedArtworkCreateManyArtworkInput | SavedArtworkCreateManyArtworkInput[]
    skipDuplicates?: boolean
  }

  export type ArtistUpsertWithoutArtworksInput = {
    update: XOR<ArtistUpdateWithoutArtworksInput, ArtistUncheckedUpdateWithoutArtworksInput>
    create: XOR<ArtistCreateWithoutArtworksInput, ArtistUncheckedCreateWithoutArtworksInput>
    where?: ArtistWhereInput
  }

  export type ArtistUpdateToOneWithWhereWithoutArtworksInput = {
    where?: ArtistWhereInput
    data: XOR<ArtistUpdateWithoutArtworksInput, ArtistUncheckedUpdateWithoutArtworksInput>
  }

  export type ArtistUpdateWithoutArtworksInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    birthYear?: NullableIntFieldUpdateOperationsInput | number | null
    deathYear?: NullableIntFieldUpdateOperationsInput | number | null
    nationality?: NullableStringFieldUpdateOperationsInput | string | null
    biography?: NullableStringFieldUpdateOperationsInput | string | null
    portraitImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ArtistUncheckedUpdateWithoutArtworksInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    birthYear?: NullableIntFieldUpdateOperationsInput | number | null
    deathYear?: NullableIntFieldUpdateOperationsInput | number | null
    nationality?: NullableStringFieldUpdateOperationsInput | string | null
    biography?: NullableStringFieldUpdateOperationsInput | string | null
    portraitImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MuseumRoomUpsertWithoutArtworksInput = {
    update: XOR<MuseumRoomUpdateWithoutArtworksInput, MuseumRoomUncheckedUpdateWithoutArtworksInput>
    create: XOR<MuseumRoomCreateWithoutArtworksInput, MuseumRoomUncheckedCreateWithoutArtworksInput>
    where?: MuseumRoomWhereInput
  }

  export type MuseumRoomUpdateToOneWithWhereWithoutArtworksInput = {
    where?: MuseumRoomWhereInput
    data: XOR<MuseumRoomUpdateWithoutArtworksInput, MuseumRoomUncheckedUpdateWithoutArtworksInput>
  }

  export type MuseumRoomUpdateWithoutArtworksInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomNumber?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    building?: StringFieldUpdateOperationsInput | string
    floor?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    mapX?: FloatFieldUpdateOperationsInput | number
    mapY?: FloatFieldUpdateOperationsInput | number
    mapWidth?: FloatFieldUpdateOperationsInput | number
    mapHeight?: FloatFieldUpdateOperationsInput | number
  }

  export type MuseumRoomUncheckedUpdateWithoutArtworksInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomNumber?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    building?: StringFieldUpdateOperationsInput | string
    floor?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    mapX?: FloatFieldUpdateOperationsInput | number
    mapY?: FloatFieldUpdateOperationsInput | number
    mapWidth?: FloatFieldUpdateOperationsInput | number
    mapHeight?: FloatFieldUpdateOperationsInput | number
  }

  export type MuseumCollectionUpsertWithoutArtworksInput = {
    update: XOR<MuseumCollectionUpdateWithoutArtworksInput, MuseumCollectionUncheckedUpdateWithoutArtworksInput>
    create: XOR<MuseumCollectionCreateWithoutArtworksInput, MuseumCollectionUncheckedCreateWithoutArtworksInput>
    where?: MuseumCollectionWhereInput
  }

  export type MuseumCollectionUpdateToOneWithWhereWithoutArtworksInput = {
    where?: MuseumCollectionWhereInput
    data: XOR<MuseumCollectionUpdateWithoutArtworksInput, MuseumCollectionUncheckedUpdateWithoutArtworksInput>
  }

  export type MuseumCollectionUpdateWithoutArtworksInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    coverImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MuseumCollectionUncheckedUpdateWithoutArtworksInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    coverImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type TourArtworkUpsertWithWhereUniqueWithoutArtworkInput = {
    where: TourArtworkWhereUniqueInput
    update: XOR<TourArtworkUpdateWithoutArtworkInput, TourArtworkUncheckedUpdateWithoutArtworkInput>
    create: XOR<TourArtworkCreateWithoutArtworkInput, TourArtworkUncheckedCreateWithoutArtworkInput>
  }

  export type TourArtworkUpdateWithWhereUniqueWithoutArtworkInput = {
    where: TourArtworkWhereUniqueInput
    data: XOR<TourArtworkUpdateWithoutArtworkInput, TourArtworkUncheckedUpdateWithoutArtworkInput>
  }

  export type TourArtworkUpdateManyWithWhereWithoutArtworkInput = {
    where: TourArtworkScalarWhereInput
    data: XOR<TourArtworkUpdateManyMutationInput, TourArtworkUncheckedUpdateManyWithoutArtworkInput>
  }

  export type TourArtworkScalarWhereInput = {
    AND?: TourArtworkScalarWhereInput | TourArtworkScalarWhereInput[]
    OR?: TourArtworkScalarWhereInput[]
    NOT?: TourArtworkScalarWhereInput | TourArtworkScalarWhereInput[]
    tourId?: StringFilter<"TourArtwork"> | string
    artworkId?: StringFilter<"TourArtwork"> | string
    order?: IntNullableFilter<"TourArtwork"> | number | null
  }

  export type SavedArtworkUpsertWithWhereUniqueWithoutArtworkInput = {
    where: SavedArtworkWhereUniqueInput
    update: XOR<SavedArtworkUpdateWithoutArtworkInput, SavedArtworkUncheckedUpdateWithoutArtworkInput>
    create: XOR<SavedArtworkCreateWithoutArtworkInput, SavedArtworkUncheckedCreateWithoutArtworkInput>
  }

  export type SavedArtworkUpdateWithWhereUniqueWithoutArtworkInput = {
    where: SavedArtworkWhereUniqueInput
    data: XOR<SavedArtworkUpdateWithoutArtworkInput, SavedArtworkUncheckedUpdateWithoutArtworkInput>
  }

  export type SavedArtworkUpdateManyWithWhereWithoutArtworkInput = {
    where: SavedArtworkScalarWhereInput
    data: XOR<SavedArtworkUpdateManyMutationInput, SavedArtworkUncheckedUpdateManyWithoutArtworkInput>
  }

  export type SavedArtworkScalarWhereInput = {
    AND?: SavedArtworkScalarWhereInput | SavedArtworkScalarWhereInput[]
    OR?: SavedArtworkScalarWhereInput[]
    NOT?: SavedArtworkScalarWhereInput | SavedArtworkScalarWhereInput[]
    userId?: StringFilter<"SavedArtwork"> | string
    artworkId?: StringFilter<"SavedArtwork"> | string
    createdAt?: DateTimeFilter<"SavedArtwork"> | Date | string
  }

  export type ArtworkCreateWithoutRoomInput = {
    id: string
    title: string
    imageUrl?: string | null
    year?: string | null
    medium?: string | null
    dimensions?: string | null
    description?: string | null
    audioUrl?: string | null
    qrCode?: string | null
    artist?: ArtistCreateNestedOneWithoutArtworksInput
    collection?: MuseumCollectionCreateNestedOneWithoutArtworksInput
    tours?: TourArtworkCreateNestedManyWithoutArtworkInput
    savedBy?: SavedArtworkCreateNestedManyWithoutArtworkInput
  }

  export type ArtworkUncheckedCreateWithoutRoomInput = {
    id: string
    title: string
    imageUrl?: string | null
    artistId?: string | null
    collectionId?: string | null
    year?: string | null
    medium?: string | null
    dimensions?: string | null
    description?: string | null
    audioUrl?: string | null
    qrCode?: string | null
    tours?: TourArtworkUncheckedCreateNestedManyWithoutArtworkInput
    savedBy?: SavedArtworkUncheckedCreateNestedManyWithoutArtworkInput
  }

  export type ArtworkCreateOrConnectWithoutRoomInput = {
    where: ArtworkWhereUniqueInput
    create: XOR<ArtworkCreateWithoutRoomInput, ArtworkUncheckedCreateWithoutRoomInput>
  }

  export type ArtworkCreateManyRoomInputEnvelope = {
    data: ArtworkCreateManyRoomInput | ArtworkCreateManyRoomInput[]
    skipDuplicates?: boolean
  }

  export type ArtworkUpsertWithWhereUniqueWithoutRoomInput = {
    where: ArtworkWhereUniqueInput
    update: XOR<ArtworkUpdateWithoutRoomInput, ArtworkUncheckedUpdateWithoutRoomInput>
    create: XOR<ArtworkCreateWithoutRoomInput, ArtworkUncheckedCreateWithoutRoomInput>
  }

  export type ArtworkUpdateWithWhereUniqueWithoutRoomInput = {
    where: ArtworkWhereUniqueInput
    data: XOR<ArtworkUpdateWithoutRoomInput, ArtworkUncheckedUpdateWithoutRoomInput>
  }

  export type ArtworkUpdateManyWithWhereWithoutRoomInput = {
    where: ArtworkScalarWhereInput
    data: XOR<ArtworkUpdateManyMutationInput, ArtworkUncheckedUpdateManyWithoutRoomInput>
  }

  export type ArtworkCreateWithoutCollectionInput = {
    id: string
    title: string
    imageUrl?: string | null
    year?: string | null
    medium?: string | null
    dimensions?: string | null
    description?: string | null
    audioUrl?: string | null
    qrCode?: string | null
    artist?: ArtistCreateNestedOneWithoutArtworksInput
    room?: MuseumRoomCreateNestedOneWithoutArtworksInput
    tours?: TourArtworkCreateNestedManyWithoutArtworkInput
    savedBy?: SavedArtworkCreateNestedManyWithoutArtworkInput
  }

  export type ArtworkUncheckedCreateWithoutCollectionInput = {
    id: string
    title: string
    imageUrl?: string | null
    artistId?: string | null
    roomId?: string | null
    year?: string | null
    medium?: string | null
    dimensions?: string | null
    description?: string | null
    audioUrl?: string | null
    qrCode?: string | null
    tours?: TourArtworkUncheckedCreateNestedManyWithoutArtworkInput
    savedBy?: SavedArtworkUncheckedCreateNestedManyWithoutArtworkInput
  }

  export type ArtworkCreateOrConnectWithoutCollectionInput = {
    where: ArtworkWhereUniqueInput
    create: XOR<ArtworkCreateWithoutCollectionInput, ArtworkUncheckedCreateWithoutCollectionInput>
  }

  export type ArtworkCreateManyCollectionInputEnvelope = {
    data: ArtworkCreateManyCollectionInput | ArtworkCreateManyCollectionInput[]
    skipDuplicates?: boolean
  }

  export type ArtworkUpsertWithWhereUniqueWithoutCollectionInput = {
    where: ArtworkWhereUniqueInput
    update: XOR<ArtworkUpdateWithoutCollectionInput, ArtworkUncheckedUpdateWithoutCollectionInput>
    create: XOR<ArtworkCreateWithoutCollectionInput, ArtworkUncheckedCreateWithoutCollectionInput>
  }

  export type ArtworkUpdateWithWhereUniqueWithoutCollectionInput = {
    where: ArtworkWhereUniqueInput
    data: XOR<ArtworkUpdateWithoutCollectionInput, ArtworkUncheckedUpdateWithoutCollectionInput>
  }

  export type ArtworkUpdateManyWithWhereWithoutCollectionInput = {
    where: ArtworkScalarWhereInput
    data: XOR<ArtworkUpdateManyMutationInput, ArtworkUncheckedUpdateManyWithoutCollectionInput>
  }

  export type TourArtworkCreateWithoutTourInput = {
    order?: number | null
    artwork: ArtworkCreateNestedOneWithoutToursInput
  }

  export type TourArtworkUncheckedCreateWithoutTourInput = {
    artworkId: string
    order?: number | null
  }

  export type TourArtworkCreateOrConnectWithoutTourInput = {
    where: TourArtworkWhereUniqueInput
    create: XOR<TourArtworkCreateWithoutTourInput, TourArtworkUncheckedCreateWithoutTourInput>
  }

  export type TourArtworkCreateManyTourInputEnvelope = {
    data: TourArtworkCreateManyTourInput | TourArtworkCreateManyTourInput[]
    skipDuplicates?: boolean
  }

  export type SavedTourCreateWithoutTourInput = {
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutSavedToursInput
  }

  export type SavedTourUncheckedCreateWithoutTourInput = {
    userId: string
    createdAt?: Date | string
  }

  export type SavedTourCreateOrConnectWithoutTourInput = {
    where: SavedTourWhereUniqueInput
    create: XOR<SavedTourCreateWithoutTourInput, SavedTourUncheckedCreateWithoutTourInput>
  }

  export type SavedTourCreateManyTourInputEnvelope = {
    data: SavedTourCreateManyTourInput | SavedTourCreateManyTourInput[]
    skipDuplicates?: boolean
  }

  export type TourArtworkUpsertWithWhereUniqueWithoutTourInput = {
    where: TourArtworkWhereUniqueInput
    update: XOR<TourArtworkUpdateWithoutTourInput, TourArtworkUncheckedUpdateWithoutTourInput>
    create: XOR<TourArtworkCreateWithoutTourInput, TourArtworkUncheckedCreateWithoutTourInput>
  }

  export type TourArtworkUpdateWithWhereUniqueWithoutTourInput = {
    where: TourArtworkWhereUniqueInput
    data: XOR<TourArtworkUpdateWithoutTourInput, TourArtworkUncheckedUpdateWithoutTourInput>
  }

  export type TourArtworkUpdateManyWithWhereWithoutTourInput = {
    where: TourArtworkScalarWhereInput
    data: XOR<TourArtworkUpdateManyMutationInput, TourArtworkUncheckedUpdateManyWithoutTourInput>
  }

  export type SavedTourUpsertWithWhereUniqueWithoutTourInput = {
    where: SavedTourWhereUniqueInput
    update: XOR<SavedTourUpdateWithoutTourInput, SavedTourUncheckedUpdateWithoutTourInput>
    create: XOR<SavedTourCreateWithoutTourInput, SavedTourUncheckedCreateWithoutTourInput>
  }

  export type SavedTourUpdateWithWhereUniqueWithoutTourInput = {
    where: SavedTourWhereUniqueInput
    data: XOR<SavedTourUpdateWithoutTourInput, SavedTourUncheckedUpdateWithoutTourInput>
  }

  export type SavedTourUpdateManyWithWhereWithoutTourInput = {
    where: SavedTourScalarWhereInput
    data: XOR<SavedTourUpdateManyMutationInput, SavedTourUncheckedUpdateManyWithoutTourInput>
  }

  export type SavedTourScalarWhereInput = {
    AND?: SavedTourScalarWhereInput | SavedTourScalarWhereInput[]
    OR?: SavedTourScalarWhereInput[]
    NOT?: SavedTourScalarWhereInput | SavedTourScalarWhereInput[]
    userId?: StringFilter<"SavedTour"> | string
    tourId?: StringFilter<"SavedTour"> | string
    createdAt?: DateTimeFilter<"SavedTour"> | Date | string
  }

  export type TourCreateWithoutArtworksInput = {
    id: string
    title: string
    description?: string | null
    coverImageUrl?: string | null
    durationMinutes?: number | null
    difficulty?: string | null
    savedBy?: SavedTourCreateNestedManyWithoutTourInput
  }

  export type TourUncheckedCreateWithoutArtworksInput = {
    id: string
    title: string
    description?: string | null
    coverImageUrl?: string | null
    durationMinutes?: number | null
    difficulty?: string | null
    savedBy?: SavedTourUncheckedCreateNestedManyWithoutTourInput
  }

  export type TourCreateOrConnectWithoutArtworksInput = {
    where: TourWhereUniqueInput
    create: XOR<TourCreateWithoutArtworksInput, TourUncheckedCreateWithoutArtworksInput>
  }

  export type ArtworkCreateWithoutToursInput = {
    id: string
    title: string
    imageUrl?: string | null
    year?: string | null
    medium?: string | null
    dimensions?: string | null
    description?: string | null
    audioUrl?: string | null
    qrCode?: string | null
    artist?: ArtistCreateNestedOneWithoutArtworksInput
    room?: MuseumRoomCreateNestedOneWithoutArtworksInput
    collection?: MuseumCollectionCreateNestedOneWithoutArtworksInput
    savedBy?: SavedArtworkCreateNestedManyWithoutArtworkInput
  }

  export type ArtworkUncheckedCreateWithoutToursInput = {
    id: string
    title: string
    imageUrl?: string | null
    artistId?: string | null
    roomId?: string | null
    collectionId?: string | null
    year?: string | null
    medium?: string | null
    dimensions?: string | null
    description?: string | null
    audioUrl?: string | null
    qrCode?: string | null
    savedBy?: SavedArtworkUncheckedCreateNestedManyWithoutArtworkInput
  }

  export type ArtworkCreateOrConnectWithoutToursInput = {
    where: ArtworkWhereUniqueInput
    create: XOR<ArtworkCreateWithoutToursInput, ArtworkUncheckedCreateWithoutToursInput>
  }

  export type TourUpsertWithoutArtworksInput = {
    update: XOR<TourUpdateWithoutArtworksInput, TourUncheckedUpdateWithoutArtworksInput>
    create: XOR<TourCreateWithoutArtworksInput, TourUncheckedCreateWithoutArtworksInput>
    where?: TourWhereInput
  }

  export type TourUpdateToOneWithWhereWithoutArtworksInput = {
    where?: TourWhereInput
    data: XOR<TourUpdateWithoutArtworksInput, TourUncheckedUpdateWithoutArtworksInput>
  }

  export type TourUpdateWithoutArtworksInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    coverImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    durationMinutes?: NullableIntFieldUpdateOperationsInput | number | null
    difficulty?: NullableStringFieldUpdateOperationsInput | string | null
    savedBy?: SavedTourUpdateManyWithoutTourNestedInput
  }

  export type TourUncheckedUpdateWithoutArtworksInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    coverImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    durationMinutes?: NullableIntFieldUpdateOperationsInput | number | null
    difficulty?: NullableStringFieldUpdateOperationsInput | string | null
    savedBy?: SavedTourUncheckedUpdateManyWithoutTourNestedInput
  }

  export type ArtworkUpsertWithoutToursInput = {
    update: XOR<ArtworkUpdateWithoutToursInput, ArtworkUncheckedUpdateWithoutToursInput>
    create: XOR<ArtworkCreateWithoutToursInput, ArtworkUncheckedCreateWithoutToursInput>
    where?: ArtworkWhereInput
  }

  export type ArtworkUpdateToOneWithWhereWithoutToursInput = {
    where?: ArtworkWhereInput
    data: XOR<ArtworkUpdateWithoutToursInput, ArtworkUncheckedUpdateWithoutToursInput>
  }

  export type ArtworkUpdateWithoutToursInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    year?: NullableStringFieldUpdateOperationsInput | string | null
    medium?: NullableStringFieldUpdateOperationsInput | string | null
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    audioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    artist?: ArtistUpdateOneWithoutArtworksNestedInput
    room?: MuseumRoomUpdateOneWithoutArtworksNestedInput
    collection?: MuseumCollectionUpdateOneWithoutArtworksNestedInput
    savedBy?: SavedArtworkUpdateManyWithoutArtworkNestedInput
  }

  export type ArtworkUncheckedUpdateWithoutToursInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    artistId?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    collectionId?: NullableStringFieldUpdateOperationsInput | string | null
    year?: NullableStringFieldUpdateOperationsInput | string | null
    medium?: NullableStringFieldUpdateOperationsInput | string | null
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    audioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    savedBy?: SavedArtworkUncheckedUpdateManyWithoutArtworkNestedInput
  }

  export type SavedArtworkCreateWithoutUserInput = {
    createdAt?: Date | string
    artwork: ArtworkCreateNestedOneWithoutSavedByInput
  }

  export type SavedArtworkUncheckedCreateWithoutUserInput = {
    artworkId: string
    createdAt?: Date | string
  }

  export type SavedArtworkCreateOrConnectWithoutUserInput = {
    where: SavedArtworkWhereUniqueInput
    create: XOR<SavedArtworkCreateWithoutUserInput, SavedArtworkUncheckedCreateWithoutUserInput>
  }

  export type SavedArtworkCreateManyUserInputEnvelope = {
    data: SavedArtworkCreateManyUserInput | SavedArtworkCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type SavedTourCreateWithoutUserInput = {
    createdAt?: Date | string
    tour: TourCreateNestedOneWithoutSavedByInput
  }

  export type SavedTourUncheckedCreateWithoutUserInput = {
    tourId: string
    createdAt?: Date | string
  }

  export type SavedTourCreateOrConnectWithoutUserInput = {
    where: SavedTourWhereUniqueInput
    create: XOR<SavedTourCreateWithoutUserInput, SavedTourUncheckedCreateWithoutUserInput>
  }

  export type SavedTourCreateManyUserInputEnvelope = {
    data: SavedTourCreateManyUserInput | SavedTourCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type AssistantConversationCreateWithoutUserInput = {
    id: string
    title?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    messages?: AssistantMessageCreateNestedManyWithoutConversationInput
  }

  export type AssistantConversationUncheckedCreateWithoutUserInput = {
    id: string
    title?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    messages?: AssistantMessageUncheckedCreateNestedManyWithoutConversationInput
  }

  export type AssistantConversationCreateOrConnectWithoutUserInput = {
    where: AssistantConversationWhereUniqueInput
    create: XOR<AssistantConversationCreateWithoutUserInput, AssistantConversationUncheckedCreateWithoutUserInput>
  }

  export type AssistantConversationCreateManyUserInputEnvelope = {
    data: AssistantConversationCreateManyUserInput | AssistantConversationCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type SavedArtworkUpsertWithWhereUniqueWithoutUserInput = {
    where: SavedArtworkWhereUniqueInput
    update: XOR<SavedArtworkUpdateWithoutUserInput, SavedArtworkUncheckedUpdateWithoutUserInput>
    create: XOR<SavedArtworkCreateWithoutUserInput, SavedArtworkUncheckedCreateWithoutUserInput>
  }

  export type SavedArtworkUpdateWithWhereUniqueWithoutUserInput = {
    where: SavedArtworkWhereUniqueInput
    data: XOR<SavedArtworkUpdateWithoutUserInput, SavedArtworkUncheckedUpdateWithoutUserInput>
  }

  export type SavedArtworkUpdateManyWithWhereWithoutUserInput = {
    where: SavedArtworkScalarWhereInput
    data: XOR<SavedArtworkUpdateManyMutationInput, SavedArtworkUncheckedUpdateManyWithoutUserInput>
  }

  export type SavedTourUpsertWithWhereUniqueWithoutUserInput = {
    where: SavedTourWhereUniqueInput
    update: XOR<SavedTourUpdateWithoutUserInput, SavedTourUncheckedUpdateWithoutUserInput>
    create: XOR<SavedTourCreateWithoutUserInput, SavedTourUncheckedCreateWithoutUserInput>
  }

  export type SavedTourUpdateWithWhereUniqueWithoutUserInput = {
    where: SavedTourWhereUniqueInput
    data: XOR<SavedTourUpdateWithoutUserInput, SavedTourUncheckedUpdateWithoutUserInput>
  }

  export type SavedTourUpdateManyWithWhereWithoutUserInput = {
    where: SavedTourScalarWhereInput
    data: XOR<SavedTourUpdateManyMutationInput, SavedTourUncheckedUpdateManyWithoutUserInput>
  }

  export type AssistantConversationUpsertWithWhereUniqueWithoutUserInput = {
    where: AssistantConversationWhereUniqueInput
    update: XOR<AssistantConversationUpdateWithoutUserInput, AssistantConversationUncheckedUpdateWithoutUserInput>
    create: XOR<AssistantConversationCreateWithoutUserInput, AssistantConversationUncheckedCreateWithoutUserInput>
  }

  export type AssistantConversationUpdateWithWhereUniqueWithoutUserInput = {
    where: AssistantConversationWhereUniqueInput
    data: XOR<AssistantConversationUpdateWithoutUserInput, AssistantConversationUncheckedUpdateWithoutUserInput>
  }

  export type AssistantConversationUpdateManyWithWhereWithoutUserInput = {
    where: AssistantConversationScalarWhereInput
    data: XOR<AssistantConversationUpdateManyMutationInput, AssistantConversationUncheckedUpdateManyWithoutUserInput>
  }

  export type AssistantConversationScalarWhereInput = {
    AND?: AssistantConversationScalarWhereInput | AssistantConversationScalarWhereInput[]
    OR?: AssistantConversationScalarWhereInput[]
    NOT?: AssistantConversationScalarWhereInput | AssistantConversationScalarWhereInput[]
    id?: StringFilter<"AssistantConversation"> | string
    userId?: StringFilter<"AssistantConversation"> | string
    title?: StringNullableFilter<"AssistantConversation"> | string | null
    createdAt?: DateTimeFilter<"AssistantConversation"> | Date | string
    updatedAt?: DateTimeFilter<"AssistantConversation"> | Date | string
  }

  export type UserCreateWithoutSavedArtworksInput = {
    id: string
    firebaseUid: string
    displayName: string
    email?: string | null
    avatarUrl?: string | null
    level?: number
    score?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    savedTours?: SavedTourCreateNestedManyWithoutUserInput
    conversations?: AssistantConversationCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutSavedArtworksInput = {
    id: string
    firebaseUid: string
    displayName: string
    email?: string | null
    avatarUrl?: string | null
    level?: number
    score?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    savedTours?: SavedTourUncheckedCreateNestedManyWithoutUserInput
    conversations?: AssistantConversationUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutSavedArtworksInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutSavedArtworksInput, UserUncheckedCreateWithoutSavedArtworksInput>
  }

  export type ArtworkCreateWithoutSavedByInput = {
    id: string
    title: string
    imageUrl?: string | null
    year?: string | null
    medium?: string | null
    dimensions?: string | null
    description?: string | null
    audioUrl?: string | null
    qrCode?: string | null
    artist?: ArtistCreateNestedOneWithoutArtworksInput
    room?: MuseumRoomCreateNestedOneWithoutArtworksInput
    collection?: MuseumCollectionCreateNestedOneWithoutArtworksInput
    tours?: TourArtworkCreateNestedManyWithoutArtworkInput
  }

  export type ArtworkUncheckedCreateWithoutSavedByInput = {
    id: string
    title: string
    imageUrl?: string | null
    artistId?: string | null
    roomId?: string | null
    collectionId?: string | null
    year?: string | null
    medium?: string | null
    dimensions?: string | null
    description?: string | null
    audioUrl?: string | null
    qrCode?: string | null
    tours?: TourArtworkUncheckedCreateNestedManyWithoutArtworkInput
  }

  export type ArtworkCreateOrConnectWithoutSavedByInput = {
    where: ArtworkWhereUniqueInput
    create: XOR<ArtworkCreateWithoutSavedByInput, ArtworkUncheckedCreateWithoutSavedByInput>
  }

  export type UserUpsertWithoutSavedArtworksInput = {
    update: XOR<UserUpdateWithoutSavedArtworksInput, UserUncheckedUpdateWithoutSavedArtworksInput>
    create: XOR<UserCreateWithoutSavedArtworksInput, UserUncheckedCreateWithoutSavedArtworksInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutSavedArtworksInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutSavedArtworksInput, UserUncheckedUpdateWithoutSavedArtworksInput>
  }

  export type UserUpdateWithoutSavedArtworksInput = {
    id?: StringFieldUpdateOperationsInput | string
    firebaseUid?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    savedTours?: SavedTourUpdateManyWithoutUserNestedInput
    conversations?: AssistantConversationUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutSavedArtworksInput = {
    id?: StringFieldUpdateOperationsInput | string
    firebaseUid?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    savedTours?: SavedTourUncheckedUpdateManyWithoutUserNestedInput
    conversations?: AssistantConversationUncheckedUpdateManyWithoutUserNestedInput
  }

  export type ArtworkUpsertWithoutSavedByInput = {
    update: XOR<ArtworkUpdateWithoutSavedByInput, ArtworkUncheckedUpdateWithoutSavedByInput>
    create: XOR<ArtworkCreateWithoutSavedByInput, ArtworkUncheckedCreateWithoutSavedByInput>
    where?: ArtworkWhereInput
  }

  export type ArtworkUpdateToOneWithWhereWithoutSavedByInput = {
    where?: ArtworkWhereInput
    data: XOR<ArtworkUpdateWithoutSavedByInput, ArtworkUncheckedUpdateWithoutSavedByInput>
  }

  export type ArtworkUpdateWithoutSavedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    year?: NullableStringFieldUpdateOperationsInput | string | null
    medium?: NullableStringFieldUpdateOperationsInput | string | null
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    audioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    artist?: ArtistUpdateOneWithoutArtworksNestedInput
    room?: MuseumRoomUpdateOneWithoutArtworksNestedInput
    collection?: MuseumCollectionUpdateOneWithoutArtworksNestedInput
    tours?: TourArtworkUpdateManyWithoutArtworkNestedInput
  }

  export type ArtworkUncheckedUpdateWithoutSavedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    artistId?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    collectionId?: NullableStringFieldUpdateOperationsInput | string | null
    year?: NullableStringFieldUpdateOperationsInput | string | null
    medium?: NullableStringFieldUpdateOperationsInput | string | null
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    audioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    tours?: TourArtworkUncheckedUpdateManyWithoutArtworkNestedInput
  }

  export type UserCreateWithoutSavedToursInput = {
    id: string
    firebaseUid: string
    displayName: string
    email?: string | null
    avatarUrl?: string | null
    level?: number
    score?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    savedArtworks?: SavedArtworkCreateNestedManyWithoutUserInput
    conversations?: AssistantConversationCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutSavedToursInput = {
    id: string
    firebaseUid: string
    displayName: string
    email?: string | null
    avatarUrl?: string | null
    level?: number
    score?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    savedArtworks?: SavedArtworkUncheckedCreateNestedManyWithoutUserInput
    conversations?: AssistantConversationUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutSavedToursInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutSavedToursInput, UserUncheckedCreateWithoutSavedToursInput>
  }

  export type TourCreateWithoutSavedByInput = {
    id: string
    title: string
    description?: string | null
    coverImageUrl?: string | null
    durationMinutes?: number | null
    difficulty?: string | null
    artworks?: TourArtworkCreateNestedManyWithoutTourInput
  }

  export type TourUncheckedCreateWithoutSavedByInput = {
    id: string
    title: string
    description?: string | null
    coverImageUrl?: string | null
    durationMinutes?: number | null
    difficulty?: string | null
    artworks?: TourArtworkUncheckedCreateNestedManyWithoutTourInput
  }

  export type TourCreateOrConnectWithoutSavedByInput = {
    where: TourWhereUniqueInput
    create: XOR<TourCreateWithoutSavedByInput, TourUncheckedCreateWithoutSavedByInput>
  }

  export type UserUpsertWithoutSavedToursInput = {
    update: XOR<UserUpdateWithoutSavedToursInput, UserUncheckedUpdateWithoutSavedToursInput>
    create: XOR<UserCreateWithoutSavedToursInput, UserUncheckedCreateWithoutSavedToursInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutSavedToursInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutSavedToursInput, UserUncheckedUpdateWithoutSavedToursInput>
  }

  export type UserUpdateWithoutSavedToursInput = {
    id?: StringFieldUpdateOperationsInput | string
    firebaseUid?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    savedArtworks?: SavedArtworkUpdateManyWithoutUserNestedInput
    conversations?: AssistantConversationUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutSavedToursInput = {
    id?: StringFieldUpdateOperationsInput | string
    firebaseUid?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    savedArtworks?: SavedArtworkUncheckedUpdateManyWithoutUserNestedInput
    conversations?: AssistantConversationUncheckedUpdateManyWithoutUserNestedInput
  }

  export type TourUpsertWithoutSavedByInput = {
    update: XOR<TourUpdateWithoutSavedByInput, TourUncheckedUpdateWithoutSavedByInput>
    create: XOR<TourCreateWithoutSavedByInput, TourUncheckedCreateWithoutSavedByInput>
    where?: TourWhereInput
  }

  export type TourUpdateToOneWithWhereWithoutSavedByInput = {
    where?: TourWhereInput
    data: XOR<TourUpdateWithoutSavedByInput, TourUncheckedUpdateWithoutSavedByInput>
  }

  export type TourUpdateWithoutSavedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    coverImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    durationMinutes?: NullableIntFieldUpdateOperationsInput | number | null
    difficulty?: NullableStringFieldUpdateOperationsInput | string | null
    artworks?: TourArtworkUpdateManyWithoutTourNestedInput
  }

  export type TourUncheckedUpdateWithoutSavedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    coverImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    durationMinutes?: NullableIntFieldUpdateOperationsInput | number | null
    difficulty?: NullableStringFieldUpdateOperationsInput | string | null
    artworks?: TourArtworkUncheckedUpdateManyWithoutTourNestedInput
  }

  export type UserCreateWithoutConversationsInput = {
    id: string
    firebaseUid: string
    displayName: string
    email?: string | null
    avatarUrl?: string | null
    level?: number
    score?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    savedArtworks?: SavedArtworkCreateNestedManyWithoutUserInput
    savedTours?: SavedTourCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutConversationsInput = {
    id: string
    firebaseUid: string
    displayName: string
    email?: string | null
    avatarUrl?: string | null
    level?: number
    score?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    savedArtworks?: SavedArtworkUncheckedCreateNestedManyWithoutUserInput
    savedTours?: SavedTourUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutConversationsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutConversationsInput, UserUncheckedCreateWithoutConversationsInput>
  }

  export type AssistantMessageCreateWithoutConversationInput = {
    id: string
    role: string
    content: string
    createdAt?: Date | string
  }

  export type AssistantMessageUncheckedCreateWithoutConversationInput = {
    id: string
    role: string
    content: string
    createdAt?: Date | string
  }

  export type AssistantMessageCreateOrConnectWithoutConversationInput = {
    where: AssistantMessageWhereUniqueInput
    create: XOR<AssistantMessageCreateWithoutConversationInput, AssistantMessageUncheckedCreateWithoutConversationInput>
  }

  export type AssistantMessageCreateManyConversationInputEnvelope = {
    data: AssistantMessageCreateManyConversationInput | AssistantMessageCreateManyConversationInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutConversationsInput = {
    update: XOR<UserUpdateWithoutConversationsInput, UserUncheckedUpdateWithoutConversationsInput>
    create: XOR<UserCreateWithoutConversationsInput, UserUncheckedCreateWithoutConversationsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutConversationsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutConversationsInput, UserUncheckedUpdateWithoutConversationsInput>
  }

  export type UserUpdateWithoutConversationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    firebaseUid?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    savedArtworks?: SavedArtworkUpdateManyWithoutUserNestedInput
    savedTours?: SavedTourUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutConversationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    firebaseUid?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    savedArtworks?: SavedArtworkUncheckedUpdateManyWithoutUserNestedInput
    savedTours?: SavedTourUncheckedUpdateManyWithoutUserNestedInput
  }

  export type AssistantMessageUpsertWithWhereUniqueWithoutConversationInput = {
    where: AssistantMessageWhereUniqueInput
    update: XOR<AssistantMessageUpdateWithoutConversationInput, AssistantMessageUncheckedUpdateWithoutConversationInput>
    create: XOR<AssistantMessageCreateWithoutConversationInput, AssistantMessageUncheckedCreateWithoutConversationInput>
  }

  export type AssistantMessageUpdateWithWhereUniqueWithoutConversationInput = {
    where: AssistantMessageWhereUniqueInput
    data: XOR<AssistantMessageUpdateWithoutConversationInput, AssistantMessageUncheckedUpdateWithoutConversationInput>
  }

  export type AssistantMessageUpdateManyWithWhereWithoutConversationInput = {
    where: AssistantMessageScalarWhereInput
    data: XOR<AssistantMessageUpdateManyMutationInput, AssistantMessageUncheckedUpdateManyWithoutConversationInput>
  }

  export type AssistantMessageScalarWhereInput = {
    AND?: AssistantMessageScalarWhereInput | AssistantMessageScalarWhereInput[]
    OR?: AssistantMessageScalarWhereInput[]
    NOT?: AssistantMessageScalarWhereInput | AssistantMessageScalarWhereInput[]
    id?: StringFilter<"AssistantMessage"> | string
    conversationId?: StringFilter<"AssistantMessage"> | string
    role?: StringFilter<"AssistantMessage"> | string
    content?: StringFilter<"AssistantMessage"> | string
    createdAt?: DateTimeFilter<"AssistantMessage"> | Date | string
  }

  export type AssistantConversationCreateWithoutMessagesInput = {
    id: string
    title?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutConversationsInput
  }

  export type AssistantConversationUncheckedCreateWithoutMessagesInput = {
    id: string
    userId: string
    title?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AssistantConversationCreateOrConnectWithoutMessagesInput = {
    where: AssistantConversationWhereUniqueInput
    create: XOR<AssistantConversationCreateWithoutMessagesInput, AssistantConversationUncheckedCreateWithoutMessagesInput>
  }

  export type AssistantConversationUpsertWithoutMessagesInput = {
    update: XOR<AssistantConversationUpdateWithoutMessagesInput, AssistantConversationUncheckedUpdateWithoutMessagesInput>
    create: XOR<AssistantConversationCreateWithoutMessagesInput, AssistantConversationUncheckedCreateWithoutMessagesInput>
    where?: AssistantConversationWhereInput
  }

  export type AssistantConversationUpdateToOneWithWhereWithoutMessagesInput = {
    where?: AssistantConversationWhereInput
    data: XOR<AssistantConversationUpdateWithoutMessagesInput, AssistantConversationUncheckedUpdateWithoutMessagesInput>
  }

  export type AssistantConversationUpdateWithoutMessagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutConversationsNestedInput
  }

  export type AssistantConversationUncheckedUpdateWithoutMessagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArtworkCreateManyArtistInput = {
    id: string
    title: string
    imageUrl?: string | null
    roomId?: string | null
    collectionId?: string | null
    year?: string | null
    medium?: string | null
    dimensions?: string | null
    description?: string | null
    audioUrl?: string | null
    qrCode?: string | null
  }

  export type ArtworkUpdateWithoutArtistInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    year?: NullableStringFieldUpdateOperationsInput | string | null
    medium?: NullableStringFieldUpdateOperationsInput | string | null
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    audioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    room?: MuseumRoomUpdateOneWithoutArtworksNestedInput
    collection?: MuseumCollectionUpdateOneWithoutArtworksNestedInput
    tours?: TourArtworkUpdateManyWithoutArtworkNestedInput
    savedBy?: SavedArtworkUpdateManyWithoutArtworkNestedInput
  }

  export type ArtworkUncheckedUpdateWithoutArtistInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    collectionId?: NullableStringFieldUpdateOperationsInput | string | null
    year?: NullableStringFieldUpdateOperationsInput | string | null
    medium?: NullableStringFieldUpdateOperationsInput | string | null
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    audioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    tours?: TourArtworkUncheckedUpdateManyWithoutArtworkNestedInput
    savedBy?: SavedArtworkUncheckedUpdateManyWithoutArtworkNestedInput
  }

  export type ArtworkUncheckedUpdateManyWithoutArtistInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    collectionId?: NullableStringFieldUpdateOperationsInput | string | null
    year?: NullableStringFieldUpdateOperationsInput | string | null
    medium?: NullableStringFieldUpdateOperationsInput | string | null
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    audioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type TourArtworkCreateManyArtworkInput = {
    tourId: string
    order?: number | null
  }

  export type SavedArtworkCreateManyArtworkInput = {
    userId: string
    createdAt?: Date | string
  }

  export type TourArtworkUpdateWithoutArtworkInput = {
    order?: NullableIntFieldUpdateOperationsInput | number | null
    tour?: TourUpdateOneRequiredWithoutArtworksNestedInput
  }

  export type TourArtworkUncheckedUpdateWithoutArtworkInput = {
    tourId?: StringFieldUpdateOperationsInput | string
    order?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type TourArtworkUncheckedUpdateManyWithoutArtworkInput = {
    tourId?: StringFieldUpdateOperationsInput | string
    order?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type SavedArtworkUpdateWithoutArtworkInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutSavedArtworksNestedInput
  }

  export type SavedArtworkUncheckedUpdateWithoutArtworkInput = {
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SavedArtworkUncheckedUpdateManyWithoutArtworkInput = {
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArtworkCreateManyRoomInput = {
    id: string
    title: string
    imageUrl?: string | null
    artistId?: string | null
    collectionId?: string | null
    year?: string | null
    medium?: string | null
    dimensions?: string | null
    description?: string | null
    audioUrl?: string | null
    qrCode?: string | null
  }

  export type ArtworkUpdateWithoutRoomInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    year?: NullableStringFieldUpdateOperationsInput | string | null
    medium?: NullableStringFieldUpdateOperationsInput | string | null
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    audioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    artist?: ArtistUpdateOneWithoutArtworksNestedInput
    collection?: MuseumCollectionUpdateOneWithoutArtworksNestedInput
    tours?: TourArtworkUpdateManyWithoutArtworkNestedInput
    savedBy?: SavedArtworkUpdateManyWithoutArtworkNestedInput
  }

  export type ArtworkUncheckedUpdateWithoutRoomInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    artistId?: NullableStringFieldUpdateOperationsInput | string | null
    collectionId?: NullableStringFieldUpdateOperationsInput | string | null
    year?: NullableStringFieldUpdateOperationsInput | string | null
    medium?: NullableStringFieldUpdateOperationsInput | string | null
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    audioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    tours?: TourArtworkUncheckedUpdateManyWithoutArtworkNestedInput
    savedBy?: SavedArtworkUncheckedUpdateManyWithoutArtworkNestedInput
  }

  export type ArtworkUncheckedUpdateManyWithoutRoomInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    artistId?: NullableStringFieldUpdateOperationsInput | string | null
    collectionId?: NullableStringFieldUpdateOperationsInput | string | null
    year?: NullableStringFieldUpdateOperationsInput | string | null
    medium?: NullableStringFieldUpdateOperationsInput | string | null
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    audioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ArtworkCreateManyCollectionInput = {
    id: string
    title: string
    imageUrl?: string | null
    artistId?: string | null
    roomId?: string | null
    year?: string | null
    medium?: string | null
    dimensions?: string | null
    description?: string | null
    audioUrl?: string | null
    qrCode?: string | null
  }

  export type ArtworkUpdateWithoutCollectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    year?: NullableStringFieldUpdateOperationsInput | string | null
    medium?: NullableStringFieldUpdateOperationsInput | string | null
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    audioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    artist?: ArtistUpdateOneWithoutArtworksNestedInput
    room?: MuseumRoomUpdateOneWithoutArtworksNestedInput
    tours?: TourArtworkUpdateManyWithoutArtworkNestedInput
    savedBy?: SavedArtworkUpdateManyWithoutArtworkNestedInput
  }

  export type ArtworkUncheckedUpdateWithoutCollectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    artistId?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    year?: NullableStringFieldUpdateOperationsInput | string | null
    medium?: NullableStringFieldUpdateOperationsInput | string | null
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    audioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
    tours?: TourArtworkUncheckedUpdateManyWithoutArtworkNestedInput
    savedBy?: SavedArtworkUncheckedUpdateManyWithoutArtworkNestedInput
  }

  export type ArtworkUncheckedUpdateManyWithoutCollectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    artistId?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    year?: NullableStringFieldUpdateOperationsInput | string | null
    medium?: NullableStringFieldUpdateOperationsInput | string | null
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    audioUrl?: NullableStringFieldUpdateOperationsInput | string | null
    qrCode?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type TourArtworkCreateManyTourInput = {
    artworkId: string
    order?: number | null
  }

  export type SavedTourCreateManyTourInput = {
    userId: string
    createdAt?: Date | string
  }

  export type TourArtworkUpdateWithoutTourInput = {
    order?: NullableIntFieldUpdateOperationsInput | number | null
    artwork?: ArtworkUpdateOneRequiredWithoutToursNestedInput
  }

  export type TourArtworkUncheckedUpdateWithoutTourInput = {
    artworkId?: StringFieldUpdateOperationsInput | string
    order?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type TourArtworkUncheckedUpdateManyWithoutTourInput = {
    artworkId?: StringFieldUpdateOperationsInput | string
    order?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type SavedTourUpdateWithoutTourInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutSavedToursNestedInput
  }

  export type SavedTourUncheckedUpdateWithoutTourInput = {
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SavedTourUncheckedUpdateManyWithoutTourInput = {
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SavedArtworkCreateManyUserInput = {
    artworkId: string
    createdAt?: Date | string
  }

  export type SavedTourCreateManyUserInput = {
    tourId: string
    createdAt?: Date | string
  }

  export type AssistantConversationCreateManyUserInput = {
    id: string
    title?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SavedArtworkUpdateWithoutUserInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    artwork?: ArtworkUpdateOneRequiredWithoutSavedByNestedInput
  }

  export type SavedArtworkUncheckedUpdateWithoutUserInput = {
    artworkId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SavedArtworkUncheckedUpdateManyWithoutUserInput = {
    artworkId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SavedTourUpdateWithoutUserInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tour?: TourUpdateOneRequiredWithoutSavedByNestedInput
  }

  export type SavedTourUncheckedUpdateWithoutUserInput = {
    tourId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SavedTourUncheckedUpdateManyWithoutUserInput = {
    tourId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssistantConversationUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messages?: AssistantMessageUpdateManyWithoutConversationNestedInput
  }

  export type AssistantConversationUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messages?: AssistantMessageUncheckedUpdateManyWithoutConversationNestedInput
  }

  export type AssistantConversationUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssistantMessageCreateManyConversationInput = {
    id: string
    role: string
    content: string
    createdAt?: Date | string
  }

  export type AssistantMessageUpdateWithoutConversationInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssistantMessageUncheckedUpdateWithoutConversationInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssistantMessageUncheckedUpdateManyWithoutConversationInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}