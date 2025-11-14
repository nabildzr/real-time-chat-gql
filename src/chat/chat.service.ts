import { Injectable } from '@nestjs/common';
import { PubSub } from 'graphql-subscriptions';
import { PrismaService } from '../prisma.service';
import { SendMessageInput } from './dto/send-message.input';

const pubSub = new PubSub();

@Injectable()
export class ChatService {
  constructor(private prisma: PrismaService) {}

  async sendMessage(sendMessageInput: SendMessageInput) {
    const message = await this.prisma.message.create({
      data: {
        content: sendMessageInput.content,
        userId: sendMessageInput.userId,
        isVoice: sendMessageInput.isVoice || false,
        voiceData: sendMessageInput.voiceData || null,
      },
      include: {
        user: true,
      },
    });

    // Publish event untuk subscription
    pubSub.publish('messageAdded', { messageAdded: message });

    return message;
  }

  async getMessages() {
    return this.prisma.message.findMany({
      include: {
        user: true,
      },
      orderBy: {
        createdAt: 'asc',
      },
    });
  }

  // Subscribe to new messages
  subscribeToMessages() {
    return (pubSub as any).asyncIterableIterator('messageAdded');
  }
}
