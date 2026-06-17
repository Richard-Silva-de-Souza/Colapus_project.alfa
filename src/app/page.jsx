"use client"
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
// import Statd from "./components/Stats";


export default function Home() {

  // Inicialização buscando os dados salvos no PC
  const [level, setLvl] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem("sheet_level") || "";
    return "";
  });
  const [vigor, setVig] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem("sheet_vigor") || "";
    return "";
  });
  const [agilidade, setAgi] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem("sheet_agilidade") || "";
    return "";
  });
  const [corpo, setCor] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem("sheet_corpo") || "";
    return "";
  });
  const [mente, setMen] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem("sheet_mente") || "";
    return "";
  });
  const [aparencia, setAp] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem("sheet_aparencia") || "";
    return "";
  });
  const [inteligencia, setInt] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem("sheet_inteligencia") || "";
    return "";
  });

  // Estados dos HPs atuais
  const [headHpAt, setHeadHpAt] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem("sheet_headHpAt") || "";
    return "";
  });
  const [armLHpAt, setArmLHpAt] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem("sheet_armLHpAt") || "";
    return "";
  });
  const [chestHpAt, setChestHpAt] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem("sheet_chestHpAt") || "";
    return "";
  });
  const [armRHpAt, setArmRHpAt] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem("sheet_armRHpAt") || "";
    return "";
  });
  const [wealtHpAt, setWealtHpAt] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem("sheet_wealtHpAt") || "";
    return "";
  });
  const [legLHpAt, setLegLHpAt] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem("sheet_legLHpAt") || "";
    return "";
  });
  const [legRHpAt, setLegRHpAt] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem("sheet_legRHpAt") || "";
    return "";
  });

  const [cont, setCont] = useState(1);
  const [textareaItens, setTextareaItens] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem("sheet_itens") || "";
    return "";
  });
  const [textareaPericias, setTextareaPericias] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem("sheet_pericias") || "";
    return "";
  });

  // Salva tudo no PC do usuário automaticamente sempre que houver alteração
  useEffect(() => {
    localStorage.setItem("sheet_level", level);
    localStorage.setItem("sheet_vigor", vigor);
    localStorage.setItem("sheet_agilidade", agilidade);
    localStorage.setItem("sheet_corpo", corpo);
    localStorage.setItem("sheet_mente", mente);
    localStorage.setItem("sheet_aparencia", aparencia);
    localStorage.setItem("sheet_inteligencia", inteligencia);
    localStorage.setItem("sheet_headHpAt", headHpAt);
    localStorage.setItem("sheet_armLHpAt", armLHpAt);
    localStorage.setItem("sheet_chestHpAt", chestHpAt);
    localStorage.setItem("sheet_armRHpAt", armRHpAt);
    localStorage.setItem("sheet_wealtHpAt", wealtHpAt);
    localStorage.setItem("sheet_legLHpAt", legLHpAt);
    localStorage.setItem("sheet_legRHpAt", legRHpAt);
    localStorage.setItem("sheet_itens", textareaItens);
    localStorage.setItem("sheet_pericias", textareaPericias);
  }, [
    level, vigor, agilidade, corpo, mente, aparencia, inteligencia,
    headHpAt, armLHpAt, chestHpAt, armRHpAt, wealtHpAt, legLHpAt, legRHpAt,
    textareaItens, textareaPericias
  ]);

  // Conversão para evitar erro de NaN na tela com o campo vazio
  const lvlNum = Number(level) || 0;
  const vigNum = Number(vigor) || 0;

  const hpBase = (((vigNum) * cont * 5) * lvlNum);

  const head = hpBase + 5;

  const wealt = hpBase + 5;

  const arm = (hpBase * 2) + 10;

  const leg = (hpBase * 3) + 15;

  const chest = (hpBase * 4) + 20;



  return (

    <main>

      <div>
        <table border={1}>

          <tr>
            <td><img
              id="atributos"
              src="/Atribulte1.png"
            /></td>
            <td><img
              id="corpo"
              src="/person live.png"
            /></td>

            <td rowSpan={2}><img
              id="pericias"
              src="pericias.png"
            /></td>
          </tr>

          <tr>
            <td colSpan={2}><img
              id="itens"
              src="/itens.png"
            /></td>
          </tr>
        </table>


        <div className="stats">
          <div id="lvl"
          >
            Nivel:<input
              type="number"
              value={level}
              onChange={(e) => setLvl(e.target.value)} />
          </div>

          <input
            id="cor"
            className="imputC"
            type="number"
            value={corpo}
            onChange={(e) => setCor(e.target.value)} />

          <input
            id="men"
            className="imputC"
            type="number"
            value={mente}
            onChange={(e) => setMen(e.target.value)} />

          <input
            type="number"
            id="vig"
            className="imputC"
            value={vigor}
            onChange={(e) => setVig(e.target.value)} />

          <input
            id="agi"
            className="imputC"
            type="number"
            value={agilidade}
            onChange={(e) => setAgi(e.target.value)} />

          <input
            id="ap"
            className="imputC"
            type="number"
            value={aparencia}
            onChange={(e) => setAp(e.target.value)} />

          <input
            id="int"
            className="imputC"
            type="number"
            value={inteligencia}
            onChange={(e) => setInt(e.target.value)} />
        </div>

        <div className="hp">
          <input
            type="text"
            id="head"
            className="imputC"
            value={head}
            readOnly
          />
          <input
            id="headHpAt"
            type="number"
            className="imputC"
            value={headHpAt}
            onChange={(e) => setHeadHpAt(e.target.value)} />

          <input
            type="text"
            id="armL"
            className="imputC"
            value={arm}
            readOnly
          />
          <input
            id="armLHpAt"
            type="number"
            className="imputC"
            value={armLHpAt}
            onChange={(e) => setArmLHpAt(e.target.value)} />

          <input
            type="text"
            id="chest"
            className="imputC"
            value={chest}
            readOnly
          />
          <input
            id="chestHpAT"
            type="number"
            className="imputC"
            value={chestHpAt}
            onChange={(e) => setChestHpAt(e.target.value)} />

          <input
            type="text"
            id="armR"
            className="imputC"
            value={arm}
            readOnly
          />
          <input
            id="armRHpAt"
            type="number"
            className="imputC"
            value={armRHpAt}
            onChange={(e) => setArmRHpAt(e.target.value)} />

          <input
            type="text"
            id="wealt"
            className="imputC"
            value={wealt}
            readOnly
          />

          <input
            id="wealtHpAt"
            type="number"
            className="imputC"
            value={wealtHpAt}
            onChange={(e) => setWealtHpAt(e.target.value)} />

          <input
            type="text"
            id="legL"
            className="imputC"
            value={leg}
            readOnly
          />

          <input
            id="legLHpAt"
            type="number"
            className="imputC"
            value={legLHpAt}
            onChange={(e) => setLegLHpAt(e.target.value)} />

          <input
            type="text"
            id="legR"
            className="imputC"
            value={leg}
            readOnly
          />
          <input
            id="legRHpAt"
            type="number"
            className="imputC"
            value={legRHpAt}
            onChange={(e) => setLegRHpAt(e.target.value)} />
        </div>

        <div>
          <textarea
            name=""
            id="iten"
            value={textareaItens}
            onChange={(e) => setTextareaItens(e.target.value)}
          ></textarea>
          <textarea
            name=""
            id="per"
            value={textareaPericias}
            onChange={(e) => setTextareaPericias(e.target.value)}
          ></textarea>
        </div>

        <Link href="/abilidades">Abilidades</Link>
      </div>

    </main>
  );
}
