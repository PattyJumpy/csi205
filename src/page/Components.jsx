import Adder from "../components/Adder";
import RadixCounter from "../components/RadixCounter";
import Temp from "../components/Temp";
import Timer from "../components/Timer";


const Calculator = () => {
  return (
    
    // <div 
    //   className="d-flex flex-wrap"
    //   style={{ 
    //     height: '400px', 
    //     width: '1020px',  
    //     margin: '20px auto', 
    //   }}
    // >
      
    //   <div className="row w-100 h-100 row-cols-2 g-0">
        
        
    //     <div className="col d-flex justify-content-center align-items-center ">
    //       <Adder />
    //     </div>
        
        
    //     <div className="col d-flex justify-content-center align-items-center ">
    //       <RadixCounter />
    //     </div>
        
        
    //     <div className="col d-flex justify-content-center align-items-center ">
    //       <Timer />
    //     </div>
        
        
    //     <div className="col d-flex justify-content-center align-items-center">
    //       <Temp />
    //     </div>
        
    //   </div>
    // </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
      <div className="flex flex-col items-center justify-content-start gap-4 w-full">
         <RadixCounter />
         <Timer />
      </div>
      <div className="flex justify-center items-start w-full">
         <Adder />
      </div>

      <div className="flex justify-center w-full lg:col-span-1  ">
        <Temp />
      </div>
    </div>
  );
}

export default Calculator;