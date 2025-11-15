import type { HttpContext } from '@adonisjs/core/http'
import Template from '#models/template'

export default class TemplatesController {
  /**
   * 🟩 Create a new template
   * POST /templates
   */
  async store({ request, response }: HttpContext) {
    const data = request.only(['name', 'category', 'language', 'content'])

    try {
      const template = await Template.create({
        name: data.name,
        category: data.category,
        language: data.language,
        content: data.content,
        body: {}, // default empty JSON object
        approved: false,
      })

      return response.created({
        message: 'Template created successfully',
        data: template,
      })
    } catch (error) {
      console.error(error)
      return response.badRequest({ message: 'Error creating template' })
    }
  }

  /**
   * 🟦 List all templates (with optional filters)
   * GET /templates
   */
  async index({ request, response }: HttpContext) {
    const { name, category, language } = request.qs()

    let query = Template.query()

    if (name) query.whereILike('name', `%${name}%`)
    if (category) query.where('category', category)
    if (language) query.where('language', language)

    const templates = await query.orderBy('created_at', 'desc')

    return response.ok({ data: templates })
  }
}
