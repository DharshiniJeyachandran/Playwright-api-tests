import {test,expect} from '@playwright/test'
import { json } from 'node:stream/consumers'

test.describe.parallel('API Testing', ()=> {
    const baseUrl = "https://reqres.in/api" 

    test('PUT request - assert endpoint', async ({request}) => {
        const response = await request.put(`${baseUrl}/users/2`, {
            data : {
                name : "new name",
                job : "new job",
            },

        })
const responseBody = JSON.parse(await response.text())
expect (response.status()).toBe(200)
expect (responseBody.name).toBe("new name")
expect (responseBody.job).toBe("new job")
expect (responseBody.updatedAt).toBeTruthy()
console.log(responseBody)
    })
})