"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";

import { Curso } from "@/interfaces/cursos";


export async function getCurso(id: number) {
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

        return (await response.json()) as Curso;

    } catch (e) {
        console.error(e);
        return {} as Curso;
    }
}


export async function updateCurso(id: number, curso: Curso) {
    try {
        const cookiesStore = await cookies();
        const token = cookiesStore.get("access_token")?.value;

        const response = await fetch(`http://localhost:8080/cursos/${id}`, {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(curso),
        });

        if (response.status === 401) {
            redirect("/login");
        }

        return await response.json();

    } catch (e) {
        console.error(e);
        return "Erro ao atualizar o curso";
    }
}