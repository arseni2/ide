import {Header} from "@/widgets/header/ui/Header";
import {ReactNode} from "react";

const DashboardLayout = ({ children }: {children: ReactNode}) => {
    return (
        <div>
            <Header />
            {children}
        </div>
    );
};

export default DashboardLayout;