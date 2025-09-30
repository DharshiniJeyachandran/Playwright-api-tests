import {test,expect} from '@playwright/test'

test.describe.parallel('API Testing', ()=> {
    const baseUrl = "https://reqres.in/api"

    test ('Post Request - assert endpoint', async ({request}) => {
        const response = await request.post(`${baseUrl}/users`, {
            data: {
                id: 1000,
            },

        })
    const responseBody = JSON.parse(await response.text())
    expect (responseBody.id).toBe(1000)
    expect (responseBody.createdAt).toBeTruthy()

    })

    test.only('Post request - Assert Login Success', async ({request}) => {
    const response = await request.post(`${baseUrl}/login`,{
        data : {
            email :"eve.holt@reqres.in",
            password : "cityslicka",
        },
    })
    const responseBody = JSON.parse(await response.text())
    expect (response.status()).toBe(200)
    expect (responseBody.token).toBeTruthy()
    console.log(responseBody)
})

  test.only('Post request - Assert Login Failure', async ({request}) => {
    const response = await request.post(`${baseUrl}/login`,{
        data : {
            email :"eve.holt@reqres.in",
        },
    })
    const responseBody = JSON.parse(await response.text())
    expect (response.status()).toBe(400)
    expect (responseBody.error).toBe("Missing password")
    console.log(responseBody)

})

})