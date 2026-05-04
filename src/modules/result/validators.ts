import z from 'zod';

export const countriesDataSchema = z.array(
  z.object({
    name: z.string().min(1).max(100),
    economic: z.number().min(-10).max(10),
    social: z.number().min(-10).max(10),
  })
);

export const quadrantDescriptionsSchema = z.object({
  auth_left: z.string().min(1),
  auth_right: z.string().min(1),
  lib_left: z.string().min(1),
  lib_right: z.string().min(1),
});

export const economicAxesSchema = z.array(
  z.object({
    label: z.string().min(1),
    range: z.tuple([z.number().min(-10).max(10), z.number().min(-10).max(10)]),
    overview: z.string().min(1),
    strengths: z.array(z.string().min(1)),
    weaknesses: z.array(z.string().min(1)),
  })
);

export const authorityAxesSchema = z.array(
  z.object({
    label: z.string().min(1),
    range: z.tuple([z.number().min(-10).max(10), z.number().min(-10).max(10)]),
    overview: z.string().min(1),
    strengths: z.array(z.string().min(1)),
    weaknesses: z.array(z.string().min(1)),
  })
);

export const justiceDefinitionsSchema = z.array(
  z.object({
    range: z.object({
      x: z.tuple([z.number(), z.number()]),
      y: z.tuple([z.number(), z.number()]),
    }),
    text: z.string().min(1),
  })
);

export const countriesSchema = z.array(
  z.object({
    name: z.string().min(1).max(100),
    economic: z.number().min(-10).max(10),
    social: z.number().min(-10).max(10),
  })
);

export const historicalModelsSchema = z.array(
  z.object({
    status: z.enum(['success', 'failed', 'unknown']),
    economic_tendency: z.enum(['left', 'center', 'right']),
    social_tendency: z.enum(['authoritarian', 'center', 'libertarian']),
    name: z.string().min(1),
    description: z.string().min(1),
  })
);

export const quadrantTitlesSchema = z.object({
  auth_right: z.string().min(1),
  auth_left: z.string().min(1),
  lib_right: z.string().min(1),
  lib_left: z.string().min(1),
});

export const charactersDataSchema = z.array(
  z.object({
    name: z.string().min(1).max(100),
    title: z.string().min(1),
    role: z.enum(['politician', 'theorist']),
    economic_tendency: z.enum(['left', 'center', 'right']),
    social_tendency: z.enum(['authoritarian', 'center', 'libertarian']),
  })
);
