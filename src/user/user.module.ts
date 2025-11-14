import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import {PrismaService} from "../prisma.service";
import {UserResolver} from "./user.resolver";

@Module({
  providers: [  PrismaService ,UserService, UserResolver]
})
export class UserModule {}
