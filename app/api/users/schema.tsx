import z, { email } from "zod";

const schema = z.object({
    id: z.number(),
    name: z.string().min(3),
    email: z.email()
});

export default schema;