import { Metadata } from "next";
import ContactoPage from "./ContactoPage";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Escríbenos y te respondemos en menos de 24 horas con una propuesta escrita. WhatsApp, correo o formulario.",
  keywords: "contacto desarrollo software Chile, cotizar proyecto tecnologico",
  alternates: { canonical: "/contacto" },
};

export default function Page() {
  return <ContactoPage />;
}
