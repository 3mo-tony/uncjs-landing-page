export type Guide = {
  slug: string;
  title: string;
  description: string;
  intro: string;
  init: string;
  steps: { title: string; text: string; code?: string }[];
  notes: string[];
};

const START_DATABASE = "docker compose up -d --wait db";

export const guides: Guide[] = [
  {
    slug: "express-jwt-auth",
    title: "Express REST API with JWT authentication",
    description:
      "Create an Express and TypeScript REST API with JWT login, refresh tokens, email verification, password reset, and PostgreSQL through Prisma.",
    intro:
      "This creates an Express 5 API in TypeScript with short-lived access tokens, refresh tokens that work once, and a PostgreSQL database through Prisma.",
    init: "npx @3mo.tony/unc.js init shop-api --yes --framework express --orm prisma --auth jwt",
    steps: [
      {
        title: "Start the database",
        text: "This starts PostgreSQL in Docker. To use your own database, set DATABASE_URL in the .env file that init created.",
        code: `cd shop-api\n${START_DATABASE}`,
      },
      {
        title: "Add a protected resource",
        text: "This generates the model, migration, validation, service, controller, routes, API docs, and tests. The --protected option makes every route require a login, and ownerId points to a user.",
        code: 'npx @3mo.tony/unc.js generate module orders --fields "total:decimal,status:enum:open/paid,ownerId:ref:users" --protected\nnpm run db:migrate',
      },
      {
        title: "Start and register a user",
        text: "The response contains the user, an access token, and a refresh token.",
        code: `npm run dev\n\ncurl -X POST http://localhost:3000/api/v1/auth/register \\\n  -H "Content-Type: application/json" \\\n  -d '{"name":"Ann","email":"ann@example.com","password":"correct horse"}'`,
      },
      {
        title: "Call the protected route",
        text: "Send the access token with every request. Without it, the API answers with a 401.",
        code: 'curl http://localhost:3000/api/v1/orders \\\n  -H "Authorization: Bearer <access token>"',
      },
    ],
    notes: [
      "Access tokens last 15 minutes. POST /api/v1/auth/refresh returns a new pair.",
      "Passwords are hashed with scrypt, and refresh tokens are stored only as hashes.",
      "Log in with identifier and password at POST /api/v1/auth/login. Run unc add --login otp to accept one-time codes too.",
      "unc add --social google,apple --2fa totp,passkey adds social login, and two-factor login with an authenticator app or biometrics.",
      "Interactive API docs are at http://localhost:3000/docs.",
      "Prefer cookies? Use --auth session. The rest stays the same.",
    ],
  },
  {
    slug: "nestjs-prisma-crud",
    title: "NestJS CRUD API with Prisma",
    description:
      "Scaffold a NestJS REST API with Prisma and PostgreSQL, and generate complete CRUD modules with validation from the command line.",
    intro:
      "The NestJS CLI gives you files to fill in. This sets up NestJS with Prisma and PostgreSQL, then generates modules that already read and write the database.",
    init: "npx @3mo.tony/unc.js init blog-api --yes --framework nest --orm prisma",
    steps: [
      {
        title: "Generate a module",
        text: "You get a NestJS module, a controller, and an injectable service, plus Zod validation, a Prisma model, and tests. The module is added to AppModule for you.",
        code: 'cd blog-api\nnpx @3mo.tony/unc.js generate module posts --fields "title:string,content:text,published:boolean,tags:string[]"',
      },
      {
        title: "Create the table",
        text: "The migration was generated with the module. Start PostgreSQL in Docker, or set DATABASE_URL in .env to use your own.",
        code: `${START_DATABASE}\nnpm run db:migrate`,
      },
      {
        title: "Start and create a post",
        text: "Unknown fields are dropped, and invalid input is answered with a 400 that lists each problem.",
        code: `npm run dev\n\ncurl -X POST http://localhost:3000/api/v1/posts \\\n  -H "Content-Type: application/json" \\\n  -d '{"title":"Hello","content":"First post","published":true,"tags":["news"]}'`,
      },
    ],
    notes: [
      "Run npm test to try every route of your modules against a separate test database.",
      "Prefer MySQL or SQLite? Add --database mysql or --database sqlite to init.",
      "Deleting is a soft delete: the row stays, with deletedAt set.",
      "Add --auth passport to init for Passport strategies, guards, and a @Roles decorator.",
      "NestJS projects are TypeScript only.",
    ],
  },
  {
    slug: "fastify-mongodb-api",
    title: "Fastify REST API with MongoDB",
    description:
      "Create a Fastify REST API with MongoDB and Mongoose in TypeScript or JavaScript, with validation, error handling, and generated CRUD routes.",
    intro:
      "This creates a Fastify 5 API with Mongoose, Zod validation, and one error format for every failure. MongoDB needs no migrations, so it is the quickest way to a running API.",
    init: "npx @3mo.tony/unc.js init events-api --yes --framework fastify --orm mongoose",
    steps: [
      {
        title: "Generate a resource",
        text: "Besides string and date there are text, int, decimal, boolean, enum, lists, and references to other modules. Add :optional for fields that may be empty.",
        code: 'cd events-api\nnpx @3mo.tony/unc.js generate module events --fields "name:string,startsAt:date,notes:string:optional"',
      },
      {
        title: "Start and create an event",
        text: "docker compose starts MongoDB. Skip it if you have your own, and set DATABASE_URL in .env.",
        code: `${START_DATABASE}\nnpm run dev\n\ncurl -X POST http://localhost:3000/api/v1/events \\\n  -H "Content-Type: application/json" \\\n  -d '{"name":"Launch","startsAt":"2027-01-15"}'`,
      },
      {
        title: "Read, update, and delete",
        text: "The same command also created these routes.",
        code: "GET    /api/v1/events?sort=-startsAt&limit=10\nGET    /api/v1/events/:id\nPATCH  /api/v1/events/:id\nDELETE /api/v1/events/:id",
      },
    ],
    notes: [
      "Add --language js for plain JavaScript as native ES modules.",
      "Add --auth jwt or --auth session for login. Passport is not available for Fastify.",
      "Add --locales es,fr,ar to translate error messages.",
    ],
  },
];
