import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { IconEye, IconEyeOff } from '@tabler/icons-react';
import { IconButton } from '@mui/material';
import { useAuthStore } from '../model/authStore';
import { useNavigate } from 'react-router';
import { loginSchema } from '../model/loginSchema';
import { type z } from 'zod';

import styles from './LoginForm.module.scss';

type LoginFormValues = z.infer<typeof loginSchema>;

async function login(data: LoginFormValues) {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (data.email === 'test@example.com' && data.password === 'password123') {
    return { success: true };
  }

  return { success: false };
}

export function LoginForm() {
  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: 'onTouched',
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const password = watch('password');
  const [showPassword, setShowPassword] = useState(false);
  const setAuthenticated = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const onSubmit = async (data: LoginFormValues) => {
    const result = await login(data);

    if (result.success === false) {
      setError('root.server', {
        type: 'server',
        message: 'Invalid email or password',
      });
    } else {
      setAuthenticated();
      navigate('/');
      console.log('Login successful');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.field}>
        {errors.root?.server && <span className={styles.error}>{errors.root.server.message}</span>}
        <label htmlFor="email">Email address</label>
        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          autoComplete="email"
          {...register('email')}
          aria-invalid={!!errors.email}
        />
        {errors.email && <span className={styles.error}>{errors.email.message}</span>}
      </div>

      <div className={styles.field}>
        <label htmlFor="password">Password</label>
        <div className={styles.passwordWrapper}>
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            autoComplete="current-password"
            {...register('password')}
            aria-invalid={!!errors.password}
          />

          <IconButton
            type="button"
            className={styles.passwordToggle}
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
          >
            {showPassword ? <IconEye /> : <IconEyeOff />}
          </IconButton>
        </div>
        {password.length < 8 && !errors.password && <span>Минимум 8 символов</span>}
        {errors.password && <span className={styles.error}>{errors.password.message}</span>}
      </div>

      <button className={styles.submitButton} type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Signing in...' : 'Sign in'}
      </button>
    </form>
  );
}
