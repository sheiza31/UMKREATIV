import LoginLayout from "./layouts/layout";
import Header from "./components/Header";
import FormLogin from "./components/FormLogin";
import AsideBar from "./components/AsideBar";
import Footer from "./components/Footer";
export default function LoginPage() {
    return (
        <LoginLayout>
            <>
                <section className="lg:col-span-6 flex flex-col justify-between p-gutter-xl lg:p-section bg-light-surface">
                    <Header />
                    <FormLogin />
                    <Footer />
                </section>
                <AsideBar />
            </>
        </LoginLayout>
    );
}