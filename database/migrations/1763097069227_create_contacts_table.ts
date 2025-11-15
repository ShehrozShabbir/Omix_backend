import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'contacts'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
        table.string('first_name').notNullable()
        table.string('last_name').nullable()
        table.string('number').nullable()
        table.string('email').nullable()
        table.string('group_type').nullable()
        table.string('number_with_country_code').nullable()
        table.timestamp('created_at')
        table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
