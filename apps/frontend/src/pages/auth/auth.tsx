import { useEffect, useState } from 'react';
import { Navigate } from 'react-router';

import { Image } from '~/libs/components/components.js';
import { AppRoute } from '~/libs/enums/enums.js';
import {
  useAppDispatch,
  useAppSelector,
  useCallback,
  useLocation
} from '~/libs/hooks/hooks.js';
import {
  authActions,
  type UserSignInRequestDto,
  type UserSignUpRequestDto
} from '~/modules/auth/auth.js';

import { SignInForm, SignUpForm } from './components/components.js';
import styles from './styles.module.scss';

const Auth: React.FC = () => {
  const dispatch = useAppDispatch();
  const { pathname } = useLocation();
  const [errorMessage, setErrorMessage] = useState<null | string>(null);

  const { user } = useAppSelector(({ auth }) => {
    return auth;
  });

  useEffect(() => {
    setErrorMessage(null);
  }, [pathname]);

  const handleSignInSubmit = useCallback(
    (payload: UserSignInRequestDto): void => {
      setErrorMessage(null);
      void dispatch(authActions.signIn(payload))
        .unwrap()
        .catch((error: unknown) => {
          const message =
            error instanceof Error ? error.message : 'An error occurred';
          setErrorMessage(message);
        });
    },
    [dispatch]
  );

  const handleSignUpSubmit = useCallback(
    (payload: UserSignUpRequestDto): void => {
      setErrorMessage(null);
      void dispatch(authActions.signUp(payload))
        .unwrap()
        .catch((error: unknown) => {
          const message =
            error instanceof Error ? error.message : 'An error occurred';
          setErrorMessage(message);
        });
    },
    [dispatch]
  );

  if (user) {
    return <Navigate to={AppRoute.ROOT} />;
  }

  const getScreen = (path: string): null | React.JSX.Element => {
    switch (path) {
      case AppRoute.SIGN_IN: {
        return <SignInForm onSubmit={handleSignInSubmit} />;
      }

      case AppRoute.SIGN_UP: {
        return <SignUpForm onSubmit={handleSignUpSubmit} />;
      }

      default: {
        return null;
      }
    }
  };

  return (
    <div className={styles['login']}>
      <section className={styles['form']}>
        <h2 className={styles['logoWrapper']}>
          <Image
            alt="Thread logo"
            height="75"
            isCircular
            // eslint-disable-next-line sonarjs/no-clear-text-protocols
            src="http://s1.iconbird.com/ico/2013/8/428/w256h2561377930292cattied.png"
            width="75"
          />
          Thread
        </h2>
        {errorMessage && (
          <div className={styles['errorAlert']}>{errorMessage}</div>
        )}
        {getScreen(pathname)}
      </section>
    </div>
  );
};

export { Auth };
