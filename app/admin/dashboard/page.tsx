import DashboardLayout from "./layouts/layout";
import KpiMetric from "./components/KpiMetric";
import WorkSpace from "./components/WorkSpace";
export default function DashboardPage() {
    return (
        <DashboardLayout>
         <KpiMetric />  
         <WorkSpace /> 
        </DashboardLayout>
    );
}