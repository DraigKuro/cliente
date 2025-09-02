import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { useTableContext } from "../context/TableContext";

interface LayoutProps {
    children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    const { nombre: mesaNombre, restaurant } = useTableContext();

    return (
        <>
            <Header
                mesa={mesaNombre || "-"}
                nombreRestaurante={restaurant?.name}
                logoUrl={restaurant?.logoUrl}
            />
            <main>{children}</main>
            <Footer restaurant={restaurant} />
        </>
    );
}
