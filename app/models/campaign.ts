import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'
import Template from '#models/template'

export default class Campaign extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare channel: 'whatsapp' | 'facebook' | 'instagram'

  @column()
  declare contacts: string

  @column.dateTime({ autoCreate: false })
  declare scheduledAt: DateTime | null

  @column()
  declare createdBy: number | null

  @column()
  declare templateId: number | null

  @column()
  declare status: 'scheduled' | 'running' | 'completed' | 'failed'

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  // ✅ Relationship
  @belongsTo(() => Template)
  declare template: BelongsTo<typeof Template>
}
