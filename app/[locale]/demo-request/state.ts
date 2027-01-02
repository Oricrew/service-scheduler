export type B2bDemoFormState = {
  status: "idle" | "success" | "error";
  delivery?: "sent" | "skipped";
  errorKey?: "missing" | "invalidContact" | "invalidVertical" | "delivery";
};

export const initialState: B2bDemoFormState = { status: "idle" };
