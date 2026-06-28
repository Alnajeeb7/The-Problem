import Navbar from "@/components/layout/Navbar";
import SubmitForm from "@/components/sections/SubmitForm";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Submit a Problem — The Problem Institute",
  description:
    "Submit a real-world problem for rigorous multi-dimensional evaluation by our interdisciplinary research team.",
};

export default function SubmitPage() {
  return (
    <main>
      <Navbar />
      <SubmitForm />
      <Footer />
    </main>
  );
}
