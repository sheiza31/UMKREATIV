import RegisterLayout from "./layouts/layout";
import Header from "./components/Header";
import FormRegister from "./components/FormRegister";
import Footer from "./components/Footer";
import AsideBar from "./components/AsideBar";
export default function RegisterPage() {
    return (
        <RegisterLayout>
            <section className="lg:col-span-6 flex flex-col justify-between p-gutter-xl lg:p-section bg-light-surface">
                <Header />
                <FormRegister />
                <Footer />
            </section>
       <AsideBar />     
        </RegisterLayout>
    );
}