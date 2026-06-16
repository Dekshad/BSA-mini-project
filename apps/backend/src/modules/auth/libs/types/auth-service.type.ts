import {
  type UserSignInRequestDto,
  type UserSignInResponseDto,
  type UserSignUpRequestDto,
  type UserSignUpResponseDto
} from './types.js';

type AuthService = {
  register(
    _userRequestDto: UserSignUpRequestDto
  ): Promise<UserSignUpResponseDto>;
  signIn(_userRequestDto: UserSignInRequestDto): Promise<UserSignInResponseDto>;
};

export { type AuthService };
