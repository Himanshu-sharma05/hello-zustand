import { create } from "zustand";
type bearStore = {
    bears:number;
    increasePopulation:()=>void;
    removeAllBears:()=>void;
    updateBears:(newBears:number)=>void;
    increaseBears:(increaseNo:number) => void;
}

const useStore = create<bearStore>((set)=>({
    bears:0,
    increasePopulation:()=> (set((state)=>({bears:state.bears+1}))),
    removeAllBears:()=> (set({bears:0})),
    updateBears: (newBears) => (set({bears:newBears})),
    increaseBears:(increaseNo) => (set((state)=> ({bears:state.bears + increaseNo})))
}))

export {useStore};