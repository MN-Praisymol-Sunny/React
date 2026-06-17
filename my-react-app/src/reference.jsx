import{ useRef} from "react";
function Refer(){
  const inputref =useRef();
  const uber=()=>{
  inputref.current.focus();
  };
  return(
    <>
    <label>NAME:</label>
    <input ref={inputref} type="text" />
    <button onClick={uber}>Enter</button>
    </>
  );
}
export default Refer;