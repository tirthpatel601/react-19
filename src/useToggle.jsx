     import { useState } from "react";


            const useToggle=(defval)=>{
                const [tirth,setTirth]=useState(defval);


                function toggleval (hello){
                    if (typeof hello!="boolean"){
                        setTirth((hello)=>!hello)
                    }else {
                        setTirth(hello)
                    }
                }

                return[tirth,toggleval]
                    
                }


            export default useToggle;