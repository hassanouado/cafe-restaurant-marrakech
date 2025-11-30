import type { Metadata } from "next";
import { Inter, Merriweather } from "next/font/google";
import "@/app/globals.css";
import { i18n } from "@/i18n-config";
import { getDictionary } from "@/data/dictionaries";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const merriweather = Merriweather({
    weight: ["300", "400", "700"],
    subsets: ["latin"],
    variable: "--font-merriweather",
});

export const metadata: Metadata = {
    title: "Cafe & Restaurant Traditionnel",
    description: "Saveurs authentiques de Marrakech",
};

export async function generateStaticParams() {
    return i18n.locales.map((locale) => ({ lang: locale }));
}

export default async function RootLayout({
    children,
    params,
}: Readonly<{
    children: React.ReactNode;
    params: Promise<{ lang: string }>;
}>) {
    const { lang } = await params;
    const dict = await getDictionary(lang as any);

    return (
        <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
            <body className={`${inter.variable} ${merriweather.variable}`}>
                <Header dict={dict} lang={lang as any} />
                {children}
                <Footer dict={dict} />
            </body>
        </html>
    );
}
