import Controls from "./components/Controls";
import { useStore } from "./store"


const App = () => {
  const bears = useStore((state)=>state.bears);

  return (
    <div className="h-screen bg-[#121212] text-white text-2xl font-[Poppins] flex flex-col items-center justify-center">
      <div>
        {bears} no of bears around here.
      </div>
      <Controls/>
    </div>
  )
}
export default App