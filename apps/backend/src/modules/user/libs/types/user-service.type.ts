import {
  type UserSignUpRequestDto,
  type UserSignUpResponseDto
} from '~/modules/auth/auth.js';

import { type User as UserModel } from '../../user.model.js';
import { type User } from './types.js';

type UserService = {
  create(_payload: UserSignUpRequestDto): Promise<UserSignUpResponseDto>;
  getByEmail(_email: string): Promise<null | User>;
  getByEmailWithPassword(_email: string): Promise<null | UserModel>;
};

export { type UserService };
