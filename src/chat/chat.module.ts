import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { ChatResolver } from './chat.resolver';
import { ChatService } from './chat.service';

@Module({
  providers: [ChatService, ChatResolver, PrismaService],
})
export class ChatModule {}
