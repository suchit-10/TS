import z from 'zod';

export const TaskCreateDTO = z.object({
body: z.object({
title: z.string().min(1),
description: z.string().optional(),
status: z.enum(['TODO', 'IN_PROGRESS', 'DONE']).optional(),
priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
dueDate: z.coerce.date().optional(),
tags: z.array(z.string()).optional(),
})
});

export const TaskUpdateDTO = z.object({
params: z.object({ id: z.string().length(24, 'Invalid id') }),
body: z.object({
title: z.string().min(1).optional(),
description: z.string().optional(),
status: z.enum(['TODO', 'IN_PROGRESS', 'DONE']).optional(),
priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
dueDate: z.coerce.date().nullable().optional(),
tags: z.array(z.string()).optional(),
}).refine((data) => Object.keys(data).length > 0, { message: 'No fields to update' })
});


export const TaskIdDTO = z.object({ params: z.object({ id: z.string().length(24, 'Invalid id') }) });


export const TaskListDTO = z.object({
query: z.object({
q: z.string().optional(),
status: z.enum(['TODO', 'IN_PROGRESS', 'DONE']).optional(),
priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
dueBefore: z.coerce.date().optional(),
dueAfter: z.coerce.date().optional(),
page: z.coerce.number().int().min(1).default(1).optional(),
limit: z.coerce.number().int().min(1).max(100).default(20).optional(),
})
});