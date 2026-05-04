import AlunoItem from "@/components/AlunoItem";
import { getAlunos } from "./action";
import Link from "next/link";

export default async function AlunosPage() {
    const alunos = await getAlunos();

    return (
        <div className="w-full min-h-screen flex flex-col items-center justify-start bg-gradient-to-b from-blue-50 to-gray-100 p-6">
            
            {/* Título */}
            <h1 className="text-4xl md:text-5xl font-extrabold mb-10 text-center text-blue-700 tracking-tight">
                Lista de Alunos
            </h1>

            {/* Card principal */}
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 w-full max-w-2xl">
                
                <ul className="flex flex-col gap-6">
                    {alunos.map((aluno) => (
                        <AlunoItem key={aluno.id} nome={aluno.nome} id={aluno.id} />
                    ))}
                </ul>

            </div>

            {/* Botão */}
            <Link 
                href="/aluno/cadastro" 
                className="mt-10 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 hover:scale-105 transition-all duration-200"
            >
                + Cadastrar aluno
            </Link>

        </div>
    );
}