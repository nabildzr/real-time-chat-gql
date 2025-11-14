import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: true,
    credentials: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    allowedHeaders: 'Content-Type, Accept, Authorization',
  });

  await app.listen(process.env.PORT ?? 3000);
  console.log(`Server running on http://localhost:3000`);
  console.log(`Chat client: http://localhost:3000/chat-client.html`);
  console.log(`GraphQL Playground: http://localhost:3000/graphql`);
}
bootstrap();
