import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class SendMessageInput {
  @Field()
  content: string;

  @Field()
  userId: string;

  @Field({ nullable: true })
  isVoice?: boolean;

  @Field({ nullable: true })
  voiceData?: string;
}
