var result=document.getElementById("result")//input taken by the inputfield
function append(value){  //function call form append in value
result.value += value //value of the input click many time into the input field
}
function clearDisplay(){
    result.value=""
}
 function deleteLast() {
    let value = result.value;
   result.value = value.slice(0, -1);
  }
  function calculate(){
    let value = result.value
    try{
        result.value=eval(value)
    }
    catch{
        result.value="Error"
        
    }
  }
