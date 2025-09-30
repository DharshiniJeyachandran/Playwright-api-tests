import {test,expect} from '@playwright/test'
import { request } from 'http';




 async  function({request}) => {
const response = await request.get("https://reqres.in/api/users/2");
await expect (response.status()).toBe(200);
const text = await response.text();
await expect (text).toContain("Janet");
console.log(await response.json()); 
return;
}

test.only("API Get Request", async  ({request}) => {
const response = await request.get("https://reqres.in/api/users/2");
await expect (response.status()).toBe(200);
const text = await response.text();
await expect (text).toContain("Janet");
console.log(await response.json()); 
})

test("API post request", async ({request})=> {
    const response =await request.post('https://reqres.in/api/users',{
        headers: { 'Content-Type': 'application/json' },
        data: {
            "name": "Raghav",
            "job": "teacher"
        }
    })
    expect (response.status()).toBe(201)
    const text = await response.text();
    expect (text).toContain("Raghav")

    console.log(await response.json());
})  

test("API post request to Reqres", async ({ request }) => {
    const response = await request.post('https://reqres.in/api/users', {
        headers: { 'Content-Type': 'application/json' },
        data: { name: "Raghav", job: "teacher" }
    });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.name).toBe("Raghav");
    console.log(body);
});

