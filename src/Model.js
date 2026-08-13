export default function Model({isvisible,errMessage}){
    if(isvisible){

        return(
           <div id="model">
                 <div id="model-content">
                   
                 <h1 style={{color:errMessage?"red":"green"}}> 
                    {errMessage!= null?errMessage:"the form has been submitted successfuly"}</h1>
            
                 </div>
             </div>
         )
    }else{
        return<></>
    }
   
}