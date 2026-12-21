import { expect, APIResponse } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { When, Then } = createBdd();

let response: APIResponse;

When('user sends a GET request to {string}', async ({ request }, endpoint) => {
  response = await request.get(`https://jsonplaceholder.typicode.com${endpoint}`);
});

Then('the response status should be {int}', async ({}, status) => {
  expect(response.status()).toBe(status);
});

Then('response should contain name {string}', async ({}, name) => {
    console.log(await response.json());
    const body = await response.json();
  expect(body.name).toBe(name);
});