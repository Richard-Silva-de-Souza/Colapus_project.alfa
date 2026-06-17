import React from 'react';

const Stats = () => {

    const [level, setLvl] = useState("");
    const [vigor, setVig] = useState("");
    // cabeça
    const hpBase = ((vigor * 5) * level) + 5;

    const head = hpBase;

    const wealt = hpBase;

    const arm = (hpBase * 2) + 5;

    const leg = (hpBase * 3) + 10;

    const chest = (hpBase * 4) + 15;

    return (
        <div>

            Nivel:<input
                type="number"
                value={level}
                onChange={(e) => setLvl(e.target.value)} />

            <br />

            Vigor:<input
                type="number"
                value={vigor}
                onChange={(e) => setVig(e.target.value)} />


            <br />

            <textarea
                readOnly
                id="head"
                value={head}
                placeholder="HP base:"
            ></textarea>

            <br />

            <textarea
                readOnly
                id="armR"
                value={arm}
                placeholder="HP base:"
            ></textarea>

            <textarea
                readOnly
                id="chast"
                value={chest}
                placeholder="HP base:"
            ></textarea>

            <textarea
                readOnly
                id="armL"
                value={arm}
                placeholder="HP base:"
            ></textarea>

            <br />

            <textarea
                readOnly
                id="wealt"
                value={wealt}
                placeholder="HP base:"
            ></textarea>

            <br />

            <textarea
                readOnly
                id="lefR"
                value={leg}
                placeholder="HP base:"
            ></textarea>

            <textarea
                readOnly
                id="legL"
                value={leg}
                placeholder="HP base:"
            ></textarea>

        </div>

    );
};

export default Stats;