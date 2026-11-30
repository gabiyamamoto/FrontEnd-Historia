import Footer from "@/components/Footer/Footer";
import Header from "@/components/Header/Header";

export default function PublicLayout ({children}){
    return (
        <>
        <Header />
        <main>{children}</main>
        <Footer />
        </>
    );
}