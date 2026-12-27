import { Metadata } from "next";
import NosotrosPage from "./NosotrosPage";

export const metadata: Metadata = {
  title: "Nosotros",
  description: "Equipo de ingeniería en Santiago. Desarrollo de software, ciberseguridad, infraestructura e inteligencia artificial, por proyecto o por horas.",
  keywords: "equipo ingenieros informáticos Chile, desarrollo software Santiago",
  alternates: { canonical: "/nosotros" },
};

export default function Page() {
  return <NosotrosPage />;
}
