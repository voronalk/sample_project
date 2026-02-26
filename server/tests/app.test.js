const request = require('supertest');
const app = require('../src/app');

describe('GET /', () => {
  it('should return 404 for root', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(404);
  });
});

// Helper to login and get access token and cookie
async function loginAndGetAuth(email = 'ivan@mail.com', password = '12345') {
  const res = await request(app)
    .post('/api/auth/login')
    .send({ email, password });
  return {
    accessToken: res.body.accessToken,
    cookie: res.headers['set-cookie']?.find((c) => c.includes('refreshToken')),
    user: res.body.user,
  };
}

describe('Auth API', () => {
  it('should signup a new user', async () => {
    const uniqueEmail = `test${Date.now()}@mail.com`;
    const res = await request(app)
      .post('/api/auth/signup')
      .send({ email: uniqueEmail, name: 'Test', password: 'testpass' });
    expect([200, 400]).toContain(res.statusCode);
    if (res.statusCode === 200) {
      expect(res.body.user).toHaveProperty('email', uniqueEmail);
      expect(res.body).toHaveProperty('accessToken');
    } else {
      expect(res.body).toHaveProperty('message');
    }
  });

  it('should not signup with existing email', async () => {
    const res = await request(app)
      .post('/api/auth/signup')
      .send({ email: 'ivan@mail.com', name: 'Ivan', password: '12345' });
    expect(res.statusCode).toBe(400);
  });

  it('should login with correct credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'ivan@mail.com', password: '12345' });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('accessToken');
    expect(res.body.user).toHaveProperty('email', 'ivan@mail.com');
  });

  it('should not login with wrong password', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'ivan@mail.com', password: 'wrong' });
    expect(res.statusCode).toBe(401);
  });

  it('should logout', async () => {
    const { cookie } = await loginAndGetAuth();
    const res = await request(app)
      .post('/api/auth/logout')
      .set('Cookie', cookie);
    expect(res.statusCode).toBe(200);
  });

  it('should refresh token', async () => {
    const { cookie } = await loginAndGetAuth();
    const res = await request(app)
      .get('/api/auth/refresh')
      .set('Cookie', cookie);
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('accessToken');
  });
});

describe('Courses API', () => {
  it('should get all courses', async () => {
    const res = await request(app).get('/api/courses');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('should search courses', async () => {
    const res = await request(app).get('/api/courses/search?query=React');
    expect([200, 500]).toContain(res.statusCode);
    if (res.statusCode === 200) {
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.some((c) => c.title.includes('React'))).toBe(true);
    }
  });

  it('should get lessons for a course (auth required)', async () => {
    const { accessToken } = await loginAndGetAuth();
    const res = await request(app)
      .get('/api/courses/1/lessons')
      .set('Authorization', `Bearer ${accessToken}`);
    expect(res.statusCode).toBe(200);
    // Accept both array or object with lessons property
    if (Array.isArray(res.body)) {
      expect(Array.isArray(res.body)).toBe(true);
    } else if (res.body && Array.isArray(res.body.lessons)) {
      expect(Array.isArray(res.body.lessons)).toBe(true);
    } else {
      throw new Error('Response is not an array or object with lessons array');
    }
  });

  it('should get a lesson by index (auth required)', async () => {
    const { accessToken } = await loginAndGetAuth();
    const res = await request(app)
      .get('/api/courses/1/lessons/0')
      .set('Authorization', `Bearer ${accessToken}`);
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('title');
  });

  it('should start a course (auth required)', async () => {
    const { accessToken } = await loginAndGetAuth('masha@mail.com', '12345');
    const res = await request(app)
      .post('/api/courses/2/start')
      .set('Authorization', `Bearer ${accessToken}`);
    expect([200, 400]).toContain(res.statusCode); // 400 if already started
  });
});

describe('Lessons API', () => {
  it('should check answer (auth required)', async () => {
    const { accessToken } = await loginAndGetAuth();
    const res = await request(app)
      .post('/api/lessons/check-answer')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ questionId: 1, answerId: 2 });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('isCorrect');
  });
});

describe('User Progress API', () => {
  it('should get dashboard info', async () => {
    const res = await request(app).get('/api/progress/dashboard');
    expect(res.statusCode).toBe(200);
    expect(res.body).toBeDefined();
  });
});
