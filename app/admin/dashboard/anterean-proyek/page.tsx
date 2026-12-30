import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { decodeSession, SESSION_COOKIE_NAME } from "@/app/lib/auth";
import DashboardLayout from "../layouts/layout";
import Kanban from "./components/Kanban";
import FilterBar from "./components/FilterBar";

export default async function AntereanProyekPage() {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    const user = decodeSession(token);

    if (!user) {
        redirect("/admin/login");
    }

    return (
        <DashboardLayout
            user={user}
            title="Antrean Proyek"
            subtitle="Pantau progres brief masuk, pengerjaan, hingga revisi selesai"
        >
            <FilterBar />
            <Kanban />
        </DashboardLayout>
    );
}
