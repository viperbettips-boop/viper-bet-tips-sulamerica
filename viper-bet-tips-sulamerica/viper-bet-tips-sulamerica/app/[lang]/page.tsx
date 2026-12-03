import { redirect } from "next/navigation";

// /pt → /pt/br (a primeira aba é o Brasil)
export default async function LangIndex({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  redirect(`/${lang}/br`);
}
