import vine from '@vinejs/vine'
export const createContactValidator = vine.compile(
  vine.object({
    first_name: vine.string().trim().minLength(1).maxLength(255),
    last_name: vine.string().trim().minLength(1).maxLength(255).optional(),
    number: vine.string().trim().minLength(1).maxLength(255),
    email: vine.string().trim().minLength(1).maxLength(25).optional(),
    groupType: vine.string().trim().minLength(1).maxLength(25),
    numberWithCountryCode: vine.string().trim().minLength(1).maxLength(30).optional(),

  })
)
