
import type { HttpContext } from '@adonisjs/core/http'
import Contact from '#models/contact'

import { createContactValidator } from '#validators/contact'
import { errors as vineErrors } from '@vinejs/vine'

export default class ContactsController {
  public async index({ response }: HttpContext) {
    const contacts = await Contact.all()
    return response.ok(contacts)
  }

 async store({ request, response }: HttpContext) {

  try {
    const payload = await request.validateUsing(createContactValidator)
    const contact = await Contact.create(
      {
        firstName: payload.first_name,
        lastName: payload.last_name,
        number: payload.number,
        email: payload.email,
        groupType: payload.groupType,
        numberWithCountryCode: payload.number

      }
    )
    return response.created({
        message: 'Contact added successfully',
      })
     } catch (error) {
        if (error instanceof vineErrors.E_VALIDATION_ERROR) {
              return response.badRequest({
                message: error.messages[0].message,
              })
            }
         return response.internalServerError({ message: error})
    }
  }

  public async show({ params, response }: HttpContext) {
    const contact = await Contact.find(params.id)
    if (!contact) {
      return response.notFound({ error: 'Contact not found' })
    }
    return response.ok(contact)
  }


  public async update({ params, request, response }: HttpContext) {
    const contact = await Contact.find(params.id)
    if (!contact) {
      return response.notFound({ error: 'Contact not found' })
    }

   const payload = await request.validateUsing(createContactValidator)
    contact.merge(payload)
    await contact.save()
    return response.ok(contact)
  }

  public async destroy({ params, response }: HttpContext) {
    const contact = await Contact.find(params.id)
    if (!contact) {
      return response.notFound({ error: 'Contact not found' })
    }
    await contact.delete()
    return response.noContent()
  }
}
