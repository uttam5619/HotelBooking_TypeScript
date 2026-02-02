

type dbConfigType = {
    username: string
    password: string
    database: string
    host: string
    dialect: string
}

export const dbConfig:dbConfigType={
  username: process.env.DB_USER!,
  password: process.env.DB_PASSWORD!,
  database: process.env.DB_NAME!,
  host: process.env.DB_HOST!,
  dialect: process.env.DB_DIALECT!
}

