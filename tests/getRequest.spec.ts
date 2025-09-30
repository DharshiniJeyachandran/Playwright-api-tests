import {test,expect} from '@playwright/test'


test.describe.parallel('API Testing', ()=> {
    const baseUrl = "https://reqres.in/api"

    test('validate GET response - valid', async ({request}) => {
        const response = await request.get(`${baseUrl}/users/2`)
        expect(response.status()).toBe(200)

        const responseBody = JSON.parse(await response.text())
        console.log(responseBody)
    })

      
  test('validate GET response - user not found (404)', async ({ request }) => {
    const res = await request.get(`${baseUrl}/users/23`);
    expect(res.status()).toBe(404);
  });

  test.only('GET request - Assert endpoint validation', async ({request}) => {
    const response = await request.get(`${baseUrl}/users/1`)
   const responseBody = JSON.parse(await response.text())

    expect (response.status()).toBe(200)
    expect (responseBody.data.id).toBe(1)
    expect (responseBody.data.first_name).toBe('George')
    expect (responseBody.data.last_name).toBe('Bluth')
    expect (responseBody.data.email).toBeTruthy()
 
  })
});
