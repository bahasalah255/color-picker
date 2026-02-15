import React,{useState} from 'react'
function Color(){
    const [color,setColor] = useState('black');
    function handlecolor(e){
        setColor(e.target.value)
    }
    return(
        <>
        <div className='form'>
        <div className='color'><h1>Color Picker</h1>
        <div style={{backgroundColor:color,
            height:100,
            width:300,
            borderRadius:8,
            }}><h5 style={{display:'flex',
                alignItems:'center',
                justifyContent: 'center',
                marginTop:15,
            }}>{color}</h5></div><br />
        <input type="color" onChange={handlecolor} value={color} />
        </div>
        </div>
        </>
    );
}
export default Color