import type { Metadata } from "next";
import ContactForm from "../components/ContactForm";

export const metadata: Metadata = {
  title: "Contact | Christian Karim",
  description:
    "Get in touch with Christian Karim, software developer and U.S. Marine Corps veteran.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactForm />
    </main>
  );
}
