import { Args, Mutation, Query, Resolver, Subscription } from '@nestjs/graphql';
import { ChatService } from './chat.service';
import { SendMessageInput } from './dto/send-message.input';
import { Message } from './entities/message.entity';

@Resolver(() => Message)
export class ChatResolver {
  constructor(private chatService: ChatService) {}

  @Query(() => [Message], { name: 'messages' })
  async getMessages() {
    return this.chatService.getMessages();
  }

  @Mutation(() => Message)
  async sendMessage(@Args('input') input: SendMessageInput) {
    return this.chatService.sendMessage(input);
  }

  @Subscription(() => Message, {
    name: 'messageAdded',
  })
  messageAdded() {
    return this.chatService.subscribeToMessages();
  }
}
