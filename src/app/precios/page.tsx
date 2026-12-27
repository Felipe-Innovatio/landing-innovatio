import { Metadata } from "next";
import PreciosPage from "./PreciosPage";

export const metadata: Metadata = {
  title: "Precios",
  description: "Precios de referencia de desarrollo web, ciberseguridad, hosting e IA. Valores en pesos chilenos, sin IVA, con el alcance por escrito.",
  keywords: "precio desarrollo web Chile, cotizar página web, costo aplicación web Chile",
  alternates: { canonical: "/precios" },
};

export default function Page() {
  return <PreciosPage />;
}
