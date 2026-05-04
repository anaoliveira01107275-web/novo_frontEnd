"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";

interface Curso {
    curso: string;
    nome: string;
    tempo: string;
    emailALuno: string;
}


export async function createCurso(data: Curso) {
    try {
        const cookiesStore = await cookies();
        const token = cookiesStore.get("access_token")?.value;

        const response = await fetch("http://localhost:8080/cursos", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        if (response.status === 401) {
            redirect("/login");
        }

        return await response.json();

    } catch (e) {
        console.error(e);
        return "Erro ao criar curso";
    }
}


export async function getCursoById(id: number) {
    try {
        const cookiesStore = await cookies();
        const token = cookiesStore.get("access_token")?.value;

        const response = await fetch(`http://localhost:8080/cursos/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (response.status === 401) {
            redirect("/login");
        }

        return await response.json();

    } catch (e) {
        console.error(e);
        return {};
    }
}


export async function updateCurso(id: number, data: Curso) {
    try {
        const cookiesStore = await cookies();
        const token = cookiesStore.get("access_token")?.value;

        const response = await fetch(`http://localhost:8080/cursos/${id}`, {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        if (response.status === 401) {
            redirect("/login");
        }

        return await response.json();

    } catch (e) {
        console.error(e);
        return "Erro ao atualizar curso";
    }
}