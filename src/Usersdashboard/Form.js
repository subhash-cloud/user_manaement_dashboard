import './UserStyle.css'



function Form(){
    return(
        <>
       <form>
<div className='input1'>
     <div className='input'>
    <label>ID:
        <input type="text" />
      </label>
     </div>

      <div className='input'>
    <label>first name:
        <input type="text" />
      </label>
     </div>

      <div className='input'>
    <label>last name:
        <input type="text" />
      </label>
     </div>

 <div className='input'> 
    <label>email:
        <input type="text" />
      </label>
     </div>
    
     <div className='input'>
    <label>department:
        <input type="text" />
      </label>
     </div>
</div>
     </form>
        </>
    )
}

export default Form;