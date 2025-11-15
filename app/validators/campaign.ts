import vine from '@vinejs/vine'

export const createCampaignValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(1).maxLength(255),
    channel: vine.enum(['whatsapp', 'facebook', 'instagram']),
    contacts: vine.enum(['all', 'vip', 'active']),
    date: vine.string(),
    time: vine.string().trim(),
    created_by: vine.number().optional(),
    template_id: vine.number().optional()
  })
)
