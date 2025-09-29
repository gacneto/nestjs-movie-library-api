import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('Movie Library')
    .setDescription(
      'Documentation of Movie library API for management of movies and tags.',
    )
    .setVersion('1.0')
    .addTag('auth', 'Operações de Autenticação')
    .addTag('movies', 'Operações de Filmes')
    .addTag('tags', 'Operações de Tags')
    .addBearerAuth() // habilita a autorização com Bearer Token (JWT) no Swagger UI
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document); // acessível em http://localhost:3000/api-docs

  const port = configService.get<number>('APP_PORT') || 3000;
  await app.listen(port);

  console.log(`🚀 Aplicação rodando na porta: ${port}`);
  console.log(
    `📚 Documentação disponível em: http://localhost:${port}/api-docs`,
  );
}
bootstrap();
