import * as z from 'zod';

export const loginSchema = z.object({
  email: z.email({ error: 'Введите корректный email' }),
  password: z.string().min(8, { error: 'Пароль должен содержать минимум 8 символов' }),
});
