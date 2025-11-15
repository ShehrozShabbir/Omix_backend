import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import { schema } from '@adonisjs/validator'
import { signupValidator,loginValidator } from '#validators/auth'
import { errors as vineErrors } from '@vinejs/vine'
export default class AuthController {
  // SIGNUP
public async signup({ request, response }: HttpContext) {
try{

  const payload = await request.validateUsing(signupValidator)
  const user = await User.create(payload)

  return response.created({ message: 'User registered', user })

}catch(error){
  if (error instanceof vineErrors.E_VALIDATION_ERROR) {
        return response.badRequest({
          status: false,
          message: 'Validation failed',
          errors: error.messages, // detailed field-wise errors
        })
      }
   return response.internalServerError({ message: error.messages[0].message })
}
}


  // LOGIN
  public async login({ request, auth, response }: HttpContext) {
    const { email, password } = request.only(['email', 'password'])
    const user = await User.verifyCredentials(email, password)
    //return response.ok({ message: 'Logged out' })
      const token = await User.accessTokens.create(user)
    return response.ok({ message: 'login.....',email:email,token:token.value!.release() })

  }

  // LOGOUT
  public async logout({ auth, response }: HttpContext) {
    await auth.use('api').revoke()
    return response.ok({ message: 'Logged out' })
  }
}
