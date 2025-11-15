/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/


import Route from '@adonisjs/core/services/router'
Route.get('/', async () => 'It works!')



Route.post('/signup', '#controllers/auth_controller.signup')
Route.post('/login', '#controllers/auth_controller.login')


Route.group(() => {
  Route.post('/logout', 'AuthController.logout')
}).middleware(['auth'])



Route.get('/templates', '#controllers/templates_controller.index')
Route.post('/templates', '#controllers/templates_controller.store')

Route.post('/campaigns', '#controllers/campaigns_controller.store')
Route.get('/campaigns', '#controllers/campaigns_controller.index')

Route.post('/contacts', '#controllers/contacts_controller.store')
Route.get('/contacts', '#controllers/contacts_controller.index')
