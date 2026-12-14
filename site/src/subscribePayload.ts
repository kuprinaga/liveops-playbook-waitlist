export const KIT_FORM_ID = "10150569";
export const KIT_PUBLIC_API_KEY = "Eg707Rz5SrAW8J_5J8cQbA";
export const SOURCE_FIELD = "liveops-playbook-waitlist";

export type SubscribeBody = {
  api_key: string;
  email: string;
  first_name: string | undefined;
  fields: {
    question: string | undefined;
    source: typeof SOURCE_FIELD;
  };
  tags: undefined;
};

/**
 * Same Kit v3 payload as the previous page.
 * A cohort field is not included: v3 only accepts custom fields that
 * already exist on the account, and creating one would change the setup.
 */
export function buildSubscribeBody(input: {
  email: string;
  firstName: string;
  question: string;
}): SubscribeBody {
  return {
    api_key: KIT_PUBLIC_API_KEY,
    email: input.email.trim(),
    first_name: input.firstName.trim() || undefined,
    fields: {
      question: input.question.trim() || undefined,
      source: SOURCE_FIELD,
    },
    tags: undefined,
  };
}
