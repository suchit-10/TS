import z from 'zod';

export const SignUpDTO = z.object({
body: z.object({
name: z.string().min(1),
email: z.string().email(),
password: z.string().min(6),
})
});


export const SignInDTO = z.object({
body: z.object({
email: z.string().email(),
password: z.string().min(6),
})
});