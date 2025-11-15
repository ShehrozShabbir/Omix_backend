import axios from 'axios'
import { DateTime } from 'luxon'
import GupshupToken from '#models/GupshupToken'
import Logger from '@ioc:Adonis/Core/Logger'

const GUPSHUP_BASE = 'https://api.gupshup.io'
const PARTNER_BASE = 'https://partner.gupshup.io' // partner endpoints

export default class GupshupService {
  public static async getAppToken(appId: string, partnerToken?: string) {
    // Return cached token if valid
    const rec = await GupshupToken.query().where('app_id', appId).first()
    if (rec && rec.accessToken && rec.expiresAt && DateTime.fromJSDate(rec.expiresAt) > DateTime.utc().plus({ minutes: 1 })) {
      return rec.accessToken
    }

    // fetch from partner API (partner token required)
    if (!partnerToken && rec?.appSecret) {
      partnerToken = rec.appSecret // in some flows we may store partner token
    }
    if (!partnerToken) {
      throw new Error('Partner token or app secret required to get app token')
    }

    const tokenUrl = `${PARTNER_BASE}/partner/app/${appId}/token`
    Logger.info({ msg: 'Fetching Gupshup app token', appId })
    const resp = await axios.get(tokenUrl, {
      headers: { Authorization: `Bearer ${partnerToken}` }
    })
    const { accessToken, expiresIn } = resp.data || {}

    const expiresAt = DateTime.utc().plus({ seconds: expiresIn || 3600 }).toJSDate()

    if (rec) {
      rec.merge({ accessToken, expiresAt }); await rec.save()
    } else {
      await GupshupToken.create({ appId, accessToken, expiresAt })
    }
    return accessToken
  }

  /** Send message (unified) - supports type and channel */
  public static async sendMessage({ appToken, payload }: { appToken: string, payload: any }) {
    // Gupshup unified send endpoint for WhatsApp: POST /wa/api/v1/msg
    const url = `${GUPSHUP_BASE}/wa/api/v1/msg`
    Logger.info({ msg: 'Sending to Gupshup', url })
    const resp = await axios.post(url, payload, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${appToken}`
      }
    })
    return resp.data
  }

  /** Send template */
  public static async sendTemplate({ appToken, templatePayload }: { appToken: string, templatePayload: any }) {
    const url = `${GUPSHUP_BASE}/wa/api/v1/template/msg`
    Logger.info({ msg: 'Sending template via Gupshup', url })
    const resp = await axios.post(url, templatePayload, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${appToken}`
      }
    })
    return resp.data
  }
}
