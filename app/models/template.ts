// app/models/template.ts
import { BaseModel, column } from '@adonisjs/lucid/orm'
import { DateTime } from 'luxon'

export default class Template extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare category: string | null

  @column()
  declare language: string | null

  @column()
  declare content: string | null

  @column()
  declare gupshupTemplateId: string | null

  @column()
  declare body: Record<string, any>

  @column()
  declare approved: boolean

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
