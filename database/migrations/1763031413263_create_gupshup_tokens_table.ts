import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'gupshup_tokens'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
           table.string('app_id').notNullable().unique()
      table.string('app_secret').nullable()
      table.string('access_token').nullable()
      table.timestamp('expires_at').nullable()

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
