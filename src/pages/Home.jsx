import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import GameGrid from '../components/GameGrid'

export default function HomePage() {
    const [ram, setRam] = useState(0);
    const [cpu, setCpu] = useState("");
    const [gpu, setGpu] = useState("");
    const [games, setGames] = useState([]);

    useEffect(() => {
        fetch("/games.json")
            .then(res => res.json())
            .then(data => setGames(data))
            .catch(err => console.error("โหลด JSON ไม่ได้:", err));
    }, []);

    const getRam = (ramStr) => {
        if (!ramStr) return 0;
        return parseFloat(ramStr);
    };

    const getCpuRank = (cpuStr) => {
        if (!cpuStr) return 0;

        cpuStr = cpuStr.toLowerCase();

        const cpu = cpuStr.split("/")[0];

        if (cpu.includes("i3") || cpu.includes("ryzen 3")) return 1;
        if (cpu.includes("i5") || cpu.includes("ryzen 5")) return 2;
        if (cpu.includes("i7") || cpu.includes("ryzen 7")) return 3;
        if (cpu.includes("i9") || cpu.includes("ryzen 9")) return 4;
        if (cpu.includes("ghz")) return 1;

        return 0;
    };

    const getGpuRank = (gpuStr) => {
        if (!gpuStr) return 0;

        gpuStr = gpuStr.toLowerCase();

        const gpu = gpuStr.split("/")[0];

        if (gpu.includes("rtx 40")) return 6;
        if (gpu.includes("rtx 30")) return 5;
        if (gpu.includes("rtx 20")) return 4;

        if (gpu.includes("gtx 10")) return 3;
        if (gpu.includes("gtx")) return 2;

        if (gpu.includes("rx 6")) return 5;
        if (gpu.includes("rx 5")) return 4;

        if (gpu.includes("intel") || gpu.includes("hd")) return 1;

        return 0;
    };

    const hasInput = ram || cpu || gpu;

    const normalizedGames = games.map(g => {
        const min = g.system_requirements.minimum;

        return {
            ...g,
            ram: getRam(min.memory),
            cpu: getCpuRank(min.processor),
            gpu: getGpuRank(min.graphics)
        };
    });

    const result = hasInput
        ? normalizedGames.filter(g => {
            return (
                (!ram || ram >= g.ram) &&
                (!cpu || getCpuRank(cpu) >= g.cpu) &&
                (!gpu || getGpuRank(gpu) >= g.gpu)
            );
        }) : [];

    return (
        <div className="flex flex-col mb-6 items-center justify-center min-h-screen bg-cover">
            <div className={`bg-black/70 backdrop-blur-lg p-8 flex gap-5 rounded-2xl shadow-xl border border-white/20 mb-10 ${hasInput ? 'mt-6' : '-mt-20'}`}>
                <input
                    type="number"
                    placeholder="RAM (GB)"
                    onChange={(e) => setRam(Number(e.target.value))}
                    className="border p-2 mb-4 w-60 text-center bg-white"
                />

                <select
                    value={cpu}
                    onChange={(e) => setCpu(e.target.value)}
                    className="border p-2 mb-4 w-60 rounded-lg bg-white"
                >
                    <option value="">เลือก CPU</option>
                    <option value="Intel Core i3">Intel Core i3</option>
                    <option value="Intel Core i5">Intel Core i5</option>
                    <option value="Intel Core i7">Intel Core i7</option>
                    <option value="Ryzen 3">Ryzen 3</option>
                    <option value="Ryzen 5">Ryzen 5</option>
                    <option value="Ryzen 7">Ryzen 7</option>
                </select>

                <select
                    value={gpu}
                    onChange={(e) => setGpu(e.target.value)}
                    className="border p-2 mb-4 w-60 rounded-lg bg-white"
                >
                    <option value="">เลือก GPU</option>
                    <option value="Intel HD Graphics">Intel HD Graphics</option>
                    <option value="GTX 1060">GTX 1060</option>
                    <option value="GTX 1650">GTX 1650</option>
                    <option value="RTX 3060">RTX 3060</option>
                    <option value="RTX 4060">RTX 4060</option>
                    <option value="RX 6600">RX 6600</option>
                </select>
            </div>

            {!hasInput ? (
                <p className="text-gray-500">กรุณาเลือก Spec</p>
            ) :
                result.length === 0 ? (
                    <p className="text-gray-500">ไม่พบเกมที่ตรงสเปค</p>
                ) : (
                    <div className="px-10">
                        <GameGrid games={result}/>
                    </div>
                )}
        </div>
    );
}