import { useState } from "react"
import Model from "./Model"

export default function Loan(){
    const [form,setForm] =useState({
        name:" ",
        phone:" ",
        age:" ",
        isEmployee:false,
        salary:null
    })
    const [showModel,setShowModel] =useState(false)
    const [errMessage,setErrMessage] =useState(null)
    

//------------- handel inputs data ----------
    function inputsChange(e){
        

            setForm({...form,[e.target.name]:e.target.value})
        
        
    }
    function handelSubmit(e){
       
            
        
        e.preventDefault()
        setErrMessage(null)
        setShowModel(true);
        if(form.age>60||form.age<20){

            setErrMessage("age is not valid")
        }else if(form.phone.length!==11){
        setErrMessage("phone error")
    }


}
    function hideModel(){
        if(showModel){

            setShowModel(false)
        }
    }
    // --------handel btn Disabeld
    
let btnDisabled=form.name ===" "||form.age.length=== 0||form.phone.length=== 0


    return(
        <div onClick={hideModel} className="flex" style={{width:"100%",eight:"100vh"}}>
            <form onSubmit={handelSubmit} className="flex" style={{flexDirection:"column",width:"60%",marginTop:"40px"}}>
                <h1>request a Loan</h1>
                <hr />
                <label>name:</label>
                <input name="name" value={form.name} 
                onChange={inputsChange} />
                <label>phone number:</label>
                <input type="number" name="phone" value={form.phone}  onChange={inputsChange} />
                <label>age:</label>
                <input name="age" value={form.age}  onChange={inputsChange} type="number" />
                <label>are you an employee?</label>
                <input type="checkbox" value={form.isEmployee} onChange={(e)=>{
                             setForm({...form,isEmployee:e.target.checked})

                }} />
                <label>salary</label>
                <select onChange={(e)=>{
                    setForm({...form,salary:e.target.value})}}>
                    <option>500</option>
                    <option>700</option>
                    <option>900</option>
                </select>
                <button className={btnDisabled?"disabeld" :" "} disabled={btnDisabled} >submit</button>
            </form>
            <Model  isvisible={showModel} errMessage={errMessage}/>
        
        </div>
    )
}