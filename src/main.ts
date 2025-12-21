import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Simple Bank TS API') // Set your API title
    .setDescription('API documention for all users') // Set your API description
    .setVersion('1.0') // Set your API version
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); // 'api' is the path to access the UI

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
