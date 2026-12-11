import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(404); // NestJS returns 404 for root if no controller is mapped to it, which is expected
  });

  it('/auth/login (POST) - should fail without credentials', () => {
    return request(app.getHttpServer())
      .post('/auth/login')
      .send({})
      .expect(400); // Should return 400 Bad Request due to ValidationPipe
  });
});
