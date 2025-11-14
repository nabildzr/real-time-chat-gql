import { Field, ID, ObjectType } from '@nestjs/graphql';
import { User } from '../../user/entities/user.entity';

@ObjectType()
export class Message {
  @Field(() => ID)
  id: string;

  @Field()
  content: string;

  @Field()
  isVoice: boolean;

  @Field({ nullable: true })
  voiceData?: string;

  @Field()
  createdAt: Date;

  @Field()
  userId: string;

  @Field(() => User, { nullable: true })
  user?: User;
}
