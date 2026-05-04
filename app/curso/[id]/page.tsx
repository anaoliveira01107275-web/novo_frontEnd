"use client";

import { Curso } from "@/interfaces/cursos";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getCurso, updateCurso } from "../cadastro/action";

export default function CursoPage() {
    const params = useParams();
    const idParam = Array.isArray(params.id) ? params.id[0] : params.id;

    const [curso, setCurso] = useState<Curso | null>(null);
    const router = useRouter();

   
    useEffect(() => {
        if (!idParam) return;

        getCurso(Number(idParam)).then(setCurso);
    }, [idParam]);

    function handleChange(value: string | number, key: keyof Curso) {
        setCurso((old) =>
            old ? { ...old, [key]: value } : old
        );
    }


    async function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!curso || !idParam) return;

        await updateCurso(Number(idParam), curso);

        router.push(`/curso/${idParam}`);
    }

    if (!curso) {
        return <div className="text-center mt-10">Carregando...</div>;
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200">
            <form
                className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md space-y-6"
                onSubmit={handleUpdate}
            >
                <h1 className="text-2xl font-bold text-center text-zinc-800">
                    Editar Curso
                </h1>

                <div className="flex flex-col gap-4">

                    <div className="flex flex-col">
                        <label className="text-sm text-zinc-600 mb-1">Nome</label>
                        <input
                            className="border border-zinc-300 rounded-lg px-3 py-2"
                            value={curso.nome || ""}
                            onChange={(e) =>
                                handleChange(e.target.value, "nome")
                            }
                        />
                    </div>

                    <div className="flex flex-col">
                        <label className="text-sm text-zinc-600 mb-1">Curso</label>
                        <input
                            className="border border-zinc-300 rounded-lg px-3 py-2"
                            value={curso.curso || ""}
                            onChange={(e) =>
                                handleChange(e.target.value, "curso")
                            }
                        />
                    </div>

                    <div className="flex flex-col">
                        <label className="text-sm text-zinc-600 mb-1">Tempo</label>
                        <input
                            className="border border-zinc-300 rounded-lg px-3 py-2"
                            value={curso.tempo || ""}
                            onChange={(e) =>
                                handleChange(e.target.value, "tempo")
                            }
                        />
                    </div>

                </div>

                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg">
                    Salvar
                </button>
            </form>
        </div>
    );
}