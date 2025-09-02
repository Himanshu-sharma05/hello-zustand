import { useStore } from "../store"

const Controls = () => {
    const increasePopulation = useStore((state)=>state.increasePopulation);
    const decreaseBears = useStore((state)=>state.removeAllBears);
    const updateBears = useStore((state)=>state.updateBears);
    const increaseBears = useStore((state)=>state.increaseBears);
  return (
    <div className="flex gap-5">
        <button className="bg-white text-black font-[Poppins] px-5 py-2 rounded-lg mt-5 cursor-pointer" onClick={increasePopulation}>Increase Bears</button>
        <button className="bg-white text-black font-[Poppins] px-5 py-2 rounded-lg mt-5 cursor-pointer" onClick={decreaseBears}>Kill Bears</button>
        <button className="bg-white text-black font-[Poppins] px-5 py-2 rounded-lg mt-5 cursor-pointer" onClick={()=>updateBears(6)}>Update Bears</button>
        <button className="bg-white text-black font-[Poppins] px-5 py-2 rounded-lg mt-5 cursor-pointer" onClick={()=>increaseBears(3)}>Increas Bears By</button>
        

    </div>
  )
}
export default Controls