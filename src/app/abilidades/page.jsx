"use client";

import Image from "next/image";
import Link from "next/link";

export default function Abilidades() {
    return (
        <main >
            <p>fkgsdhfijg</p>


            <Link href="/" >Voltar para a Home</Link>

            <div>
                <table border={1}>
                    <th>abilidades</th>
                    <td>tipo</td>
                    <th>custo</th>
                    <th>ação</th>
                    <th>alcance</th>
                    <th>efeito</th>
                    <th>remover</th>
                    <th>adiçionar</th>
                    <tr>
                        <td>queimar provas</td>
                        <td>Colapsada</td>
                        <td>2PC</td>
                        <td>Movimento</td>
                        <td>curto</td>
                        <td>2d10(fire) +2d6(corupt)</td>
                        <td></td>
                    </tr>
                </table>
            </div>

        </main>
    );
}