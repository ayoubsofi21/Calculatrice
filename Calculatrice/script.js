const cells=document.querySelectorAll(".cell")
const AC=document.getElementById('AC');
const input=document.getElementById('operation');
const egal=document.getElementById('egal')
function Reload(){
    AC.addEventListener(
        "click",()=>{
            input.value=''
        }
    )
}

    // cell.addEventListener('click',()=>{
    //     input.textContent=cell.textContent;        
    // })
    cells.forEach(ele => {
        ele.addEventListener("click",()=>{
            if(ele.textContent!=='='){

                input.value+=ele.textContent
            }
        })        
    });
    egal.addEventListener("click",()=>{
        if(input.value!==''){
            result=eval(input.value);
            input.value=result
        }
      
    }
)
Reload();