import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const SALT_BYTES = 16;
const HASH_LENGTH = 64;

class Encrypt {
  public hash = (password: string): string => {
    const salt = randomBytes(SALT_BYTES).toString('hex');
    const hash = scryptSync(password, salt, HASH_LENGTH).toString('hex');

    return `${salt}:${hash}`;
  };

  public compare = (password: string, hashWithSalt: string): boolean => {
    const [salt, hash] = hashWithSalt.split(':');

    if (!salt || !hash) {
      return false;
    }

    const testHash = scryptSync(password, salt, HASH_LENGTH).toString('hex');

    return timingSafeEqual(
      Buffer.from(hash, 'hex'),
      Buffer.from(testHash, 'hex')
    );
  };
}

const encrypt = new Encrypt();

export { encrypt };
