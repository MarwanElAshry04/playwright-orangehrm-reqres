import { test, expect } from '@playwright/test';

test('get users page 2 returns six users', async ({ request }) => {
    const response = await request.get('https://reqres.in/api/users?page=2');

    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    expect(responseBody.page).toBe(2);
    expect(responseBody.data.length).toBe(6);
});

test('get a single user', async ({ request }) => {
    const response = await request.get('https://reqres.in/api/users/2');

    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    expect(responseBody.data.id).toBe(2);
    expect(responseBody.data.email).toContain('@reqres.in');
});

test('unknown user returns 404', async ({ request }) => {
    const response = await request.get('https://reqres.in/api/users/23');

    expect(response.status()).toBe(404);
});

test('create a new user', async ({ request }) => {
    const newUser = {name: 'Exampling Ex', job: 'Software Engineer'};

    const response = await request.post('/api/users', {data: newUser });

    expect (response.status()).toBe(201);
    const createdUser = await response.json();
    expect(createdUser).toMatchObject(newUser);
    expect(createdUser.id).toBeTruthy();
});

test('login without a password returns 400 with an error' , async ({ request }) => {
    const response = await request.post('/api/login', { data: { email: 'eve.holt@reqres.in' } });
    
    expect(response.status()).toBe(400);
    expect (await response.json()).toEqual({ error: 'Missing password' });
});

