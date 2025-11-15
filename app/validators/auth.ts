import vine from '@vinejs/vine'
import Database from '@ioc:Adonis/Lucid/Database' // optional, Db injected into callback too

export const signupValidator = vine.compile(
  vine.object({
    email: vine.string().trim().email().unique(async (db, value) => {
      // db is the query builder instance
      const row = await db.from('users').where('emaazil', value).first()
      return !row // return true when unique (no row found)
    }),
    password: vine.string().minLength(6),
  })
)

export const loginValidator = vine.compile(
  vine.object({
    email: vine.string().trim().email(),
    password: vine.string().minLength(6),
  })
)
