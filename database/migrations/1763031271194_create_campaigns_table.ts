import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'campaigns'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.string('name').notNullable()
      table.enum('channel', ['whatsapp','facebook','instagram']).notNullable()
      table.string('contacts').notNullable()
      table.timestamp('scheduled_at').nullable()
      table.integer('created_by').nullable()
      table
        .integer('template_id')
      table.enum('status', ['scheduled','running','completed','failed']).defaultTo('scheduled')
      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
