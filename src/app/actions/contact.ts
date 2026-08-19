"use server";

import { submitContact, type ContactPayload } from "@/lib/contact";

export async function sendContact(payload: ContactPayload) {
  return submitContact(payload);
}
