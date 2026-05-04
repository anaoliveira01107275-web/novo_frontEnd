import { AlunoData } from "./alunos";

export interface CursoData {
    id: number;
    nome: string;
    tempo: string;
    curso: string;
    descricao: string;
    createdAt: Date;
    updateAt: Date;
}

export interface Curso extends CursoData {
    alunos: AlunoData[];
}