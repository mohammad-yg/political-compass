import z from 'zod';

export const optionSchema = z.object({
  title: z.string().min(1, { message: 'عنوان گزینه نمی‌تواند خالی باشد.' }),
  value: z
    .string()
    .min(1, { message: 'مقدار گزینه نمی‌تواند خالی باشد.' })
    .regex(/^R|L|T|B:[0-9]+(\.[0-9]+)?$/),
});

export const questionsSchema = z.array(
  z.object({
    id: z.string().min(1).max(64),
    title: z.string().min(1, { message: 'عنوان اصلی آزمون ضروری است.' }),
    options: z
      .array(optionSchema)
      .min(1, { message: 'حداقل یک گزینه (سوال) باید وجود داشته باشد.' }),
  })
);
