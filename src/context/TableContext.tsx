import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import type { Restaurant } from '../types/restaurant';
import { tableApi } from "../api/tableApi";
import { restaurantApi } from "../api/restaurantApi";

interface TableContextType {
    uid: string;
    nombre: string;
    restaurant: Restaurant | null;
    setTable: (uid: string, nombre: string) => void;
    clearTable: () => void;
    fetchTable: (uid: string) => Promise<void>;
}

const TableContext = createContext<TableContextType | undefined>(undefined);

export const TableProvider = ({ children }: { children: ReactNode }) => {
    const [uid, setUid] = useState<string>("");
    const [nombre, setNombre] = useState<string>("");
    const [restaurant, setRestaurant] = useState<Restaurant | null>(null);

    useEffect(() => {
        const savedUid = sessionStorage.getItem("mesaUid");
        const savedNombre = sessionStorage.getItem("mesaNombre");
        if (savedUid && savedNombre) {
            setUid(savedUid);
            setNombre(savedNombre);
        }
    }, []);

    useEffect(() => {
        restaurantApi.getRestaurant()
            .then(data => setRestaurant(data))
            .catch(err => console.error("Error al cargar restaurante:", err));
    }, []);

    const setTable = (mesaUid: string, mesaNombre: string) => {
        setUid(mesaUid);
        setNombre(mesaNombre);
        sessionStorage.setItem("mesaUid", mesaUid);
        sessionStorage.setItem("mesaNombre", mesaNombre);
    };

    const clearTable = () => {
        setUid("");
        setNombre("");
        sessionStorage.removeItem("mesaUid");
        sessionStorage.removeItem("mesaNombre");
    };

    const fetchTable = async (mesaUid: string) => {
        try {
            const data = await tableApi.getByUid(mesaUid);
            setTable(mesaUid, data.nombre);
        } catch (err) {
            console.error("Error al cargar mesa:", err);
        }
    };

    return (
        <TableContext.Provider value={{ uid, nombre, restaurant, setTable, clearTable, fetchTable }}>
            {children}
        </TableContext.Provider>
    );
};

export const useTableContext = () => {
    const context = useContext(TableContext);
    if (!context) throw new Error("useTableContext debe usarse dentro de TableProvider");
    return context;
};
