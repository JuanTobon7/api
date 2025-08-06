import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from '../prisma/prisma.module';
import { TasksModule } from './tasks/tasks.module';
import { AuthModule } from './auth/auth.module';
import { ApiResponseModule } from './api-response/api-response.module';

@Module({
  imports: [AuthModule, TasksModule, PrismaModule, ApiResponseModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
