import type { HttpContext } from '@adonisjs/core/http'
import Campaign from '#models/campaign'
import { createCampaignValidator } from '#validators/campaign'
import { errors as vineErrors } from '@vinejs/vine'
import { DateTime } from 'luxon'
export default class CampaignsController {
  /**
   * 🟦 List all campaigns (GET /campaigns)
   */
  async index({ response }: HttpContext) {
    const campaigns = await Campaign.query().orderBy('created_at', 'desc')
    return response.ok({ data: campaigns })
  }

  /**
   * 🟩 Create a new campaign (POST /campaigns)
   */
 async store({ request, response }: HttpContext) {
  try {
    const payload = await request.validateUsing(createCampaignValidator);

     const scheduledAt = DateTime.fromFormat(
      `${payload.date} ${payload.time}`,
      'yyyy-MM-dd HH:mm' // adjust format if needed
    );

    // Validate the parsed date
    if (!scheduledAt.isValid) {
      return response.badRequest({ message: 'Invalid date or time' });
    }

    const campaign = await Campaign.create({
      name: payload.name,
      channel: payload.channel,
      contacts: payload.contacts,
      scheduledAt: scheduledAt,
      templateId: payload.template_id,
      createdBy: 1,
      status: 'scheduled',
    });

    return response.created({
      message: 'Campaign created successfully',
      data: campaign,
    });
  } catch (error) {
    if (error instanceof vineErrors.E_VALIDATION_ERROR) {
      return response.badRequest({
        message: error.messages[0].message,
      });
    }
    return response.internalServerError({ message: error.message || 'Something went wrong' });
  }
}

  /**
   * 🔍 Get a specific campaign (GET /campaigns/:id)
   */
  async show({ params, response }: HttpContext) {
    const campaign = await Campaign.find(params.id)
    if (!campaign) return response.notFound({ message: 'Campaign not found' })
    return response.ok({ data: campaign })
  }

  /**
   * ✏️ Update a campaign (PUT /campaigns/:id)
   */
  async update({ params, request, response }: HttpContext) {
    const campaign = await Campaign.find(params.id)
    if (!campaign) return response.notFound({ message: 'Campaign not found' })

    const data = request.only(['name', 'channel', 'contacts', 'scheduled_at', 'status'])
    campaign.merge({
      name: data.name ?? campaign.name,
      channel: data.channel ?? campaign.channel,
      contacts: data.contacts ?? campaign.contacts,
      scheduledAt: data.scheduled_at ? new Date(data.scheduled_at) : campaign.scheduledAt,
      status: data.status ?? campaign.status,
    })

    await campaign.save()
    return response.ok({ message: 'Campaign updated successfully', data: campaign })
  }

  /**
   * ❌ Delete a campaign (DELETE /campaigns/:id)
   */
  async destroy({ params, response }: HttpContext) {
    const campaign = await Campaign.find(params.id)
    if (!campaign) return response.notFound({ message: 'Campaign not found' })

    await campaign.delete()
    return response.ok({ message: 'Campaign deleted successfully' })
  }
}
