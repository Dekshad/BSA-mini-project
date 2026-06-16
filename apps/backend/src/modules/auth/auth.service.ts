import { HTTPError } from '~/libs/exceptions/exceptions.js';
import { encrypt } from '~/libs/modules/encrypt/encrypt.js';
import { HTTPCode } from '~/libs/modules/http/http.js';

import { type UserService } from '../user/user.js';
import {
  type AuthService,
  type UserSignInRequestDto,
  type UserSignInResponseDto,
  type UserSignUpRequestDto,
  type UserSignUpResponseDto
} from './libs/types/types.js';
import { signInValidationSchema } from './libs/validation-schemas/validation-schemas.js';

type Constructor = {
  userService: UserService;
};

class Auth implements AuthService {
  #userService: UserService;

  public register = async (
    userRequestDto: UserSignUpRequestDto
  ): Promise<UserSignUpResponseDto> => {
    const hashedPassword = encrypt.hash(userRequestDto.password);

    return await this.#userService.create({
      ...userRequestDto,
      password: hashedPassword
    });
  };

  public signIn = async (
    userRequestDto: UserSignInRequestDto
  ): Promise<UserSignInResponseDto> => {
    const { error } = signInValidationSchema.validate(userRequestDto, {
      abortEarly: false
    });

    if (error) {
      throw error;
    }

    const userWithPassword = await this.#userService.getByEmailWithPassword(
      userRequestDto.email
    );

    if (!userWithPassword) {
      throw new HTTPError({
        message: 'User not found',
        status: HTTPCode.NOT_FOUND
      });
    }

    const isPasswordValid = encrypt.compare(
      userRequestDto.password,
      userWithPassword.password
    );

    if (!isPasswordValid) {
      throw new HTTPError({
        message: 'Login failed. Invalid Email or Password',
        status: HTTPCode.UNPROCESSED_ENTITY
      });
    }

    const tokenData = { id: userWithPassword.id };
    const token = `token from ${JSON.stringify(tokenData)}`;

    const user = await this.#userService.getByEmail(userRequestDto.email);

    if (!user) {
      throw new HTTPError({
        message: 'User not found',
        status: HTTPCode.NOT_FOUND
      });
    }

    return {
      token,
      user
    };
  };

  public constructor({ userService }: Constructor) {
    this.#userService = userService;
  }
}

export { Auth };
