import { addTaskAPI } from "@/service/zapService";
import { useCallback, useState } from "react";

function useZap() {
  const [scan, setScan] = useState();
    
const addTask = useCallback(async(url: any) => {
    try {
        const res = await addTaskAPI(url);
    } catch (err) {
        console.error(err);
    } finally {

    }
}, []);

const scanOWASP = useCallback(async(url: any) => {
    try {
        const res = await addTaskAPI(url);
        console.log(res);
    } catch (err) {
        console.error(err);
    } finally {

    }
}, []);

const scanOWASPShort = useCallback(async(url: any) => {
    try {
        const res = await addTaskAPI(url);
        console.log(res);
    } catch (err) {
        console.error(err);
    } finally {

    }
}, []);

  return {
    addTask,
    scanOWASP,
    scanOWASPShort
  }
}

export default useZap
