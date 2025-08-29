import './App.css'
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import { Button } from '@mui/material';
import { useState } from 'react';


function App() {

  const [interest, setInterest] = useState(0);
  const [principle, setPrinciple] = useState(0);
  const [rate, setRate] = useState(0);
  const [year, setYear] = useState(0);
  const [invalidPrinciple, setInvalidPrinciple] = useState(false);
  const [invalidRate, setInvalidRate] = useState(false);
  const [invalidYear, setInvalidYear] = useState(false);

  const validateInputs = (inputTag)=>{
    const {name, value} = inputTag;
    console.log(name, value); 
    if(name == "principle"){
      setPrinciple(value)
      if(!!value.match(/^\d*\.?\d+$/)){
        setInvalidPrinciple(false);
      }else {
        setInvalidPrinciple(true);
      }
    }

    if(name == "year"){
      setYear(value)
      if(!!value.match(/^\d*\.?\d+$/)){
        setInvalidYear(false);
      }else {
        setInvalidYear(true);
      }
    }

    if(name == "rate"){
      setRate(value)
      if(!!value.match(/^\d*\.?\d+$/)){
        setInvalidRate(false);
      }else {
        setInvalidRate(true);
      }
    }
  };

  const handleCalculate = (e) =>{
    e.preventDefault();
    if(principle && rate && year){
      setInterest(principle*rate*year/100);
    } else {
      alert("please fill the form !!");
    }
  }

  const handleReset = () =>{
    setInterest(0);
    setRate(0);
    setYear(0);
    setPrinciple(0);
    setInvalidPrinciple(false);
    setInvalidRate(false);
    setInvalidYear(false);
  }


  return (
    <>
      <div style={{width : "100%", minHeight: "100vh"}} className='d-flex justify-content-center align-items-center bg-dark'>
        <div style={{width:"600px"}} className='bg-light rounded p-5'>
          <h3 className='text-center'>Simple interest calculator</h3>
          <p className='text-center'>Calculate your simple interest Easily!</p>
          <div className='bg-warning p-3 text-light text-center rounded mb-3'>
            <h1>&#x20B9; {interest}</h1>
            <p className='fw-bolder'>Total Simple Interest</p>
          </div>
          <form>
            <div className='mb-3'>
               <TextField name='principle' onChange={(e)=>validateInputs(e.target)} className='w-100' id="outlined-principle" label="Principle" variant="outlined" value={principle || ""} />
            </div>
            {
              invalidPrinciple && <div className='mb-3 text-danger fw-bolder'>Invalid Principle Amount !!</div>
            }
            <div className='mb-3'>
               <TextField name='rate' onChange={(e)=>validateInputs(e.target)} className='w-100' id="outlined-rate" label="Rate of interest" variant="outlined" value={rate || ""}/>
            </div>
            {
              invalidRate && <div className='mb-3 text-danger fw-bolder'>Invalid Rate Amount !!</div>
            }
            <div className='mb-3'>
               <TextField name='year' onChange={(e)=>validateInputs(e.target)} className='w-100' id="outlined-year" label="year (yr)" variant="outlined"value={year || ""} />
            </div>
            {
              invalidYear && <div className='mb-3 text-danger fw-bolder'>Invalid year !!</div>
            }
            <Stack direction="row" spacing={2} className='w-100'>
                <Button style={{width: "50%", height:"70px"}}  variant="contained" className='bg-dark'disabled={invalidPrinciple||invalidRate|| invalidYear} onClick={handleCalculate} type='submit'>CALCULATE</Button>
                <Button style={{width: "50%", height:"70px"}} className="border border-dark text-dark" variant="outlined" onClick={handleReset}>RESET</Button>
            </Stack>
          </form>

        </div>
      </div>
    </>
  )
}

export default App
