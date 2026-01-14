const button=document.getElementsByClassName('btn-complete')


for(let btn of button){
    
    btn.addEventListener('click',function(event){

btn.classList.add('opacity-20')
event.target.disabled=true
const taskNumber=document.getElementById('task-number').innerText;
const convertTaskNum=parseFloat(taskNumber);
const updateTaskNum=convertTaskNum-1;
document.getElementById('task-number').innerText=updateTaskNum

const totalTask=document.getElementById('totalTask').innerText;
const convertedTotalTask=parseFloat(totalTask);
const updatedTotalTask=convertedTotalTask+1;
document.getElementById('totalTask').innerText=updatedTotalTask;
alert("board update successfully")
const hisTory=document.getElementById('history')

//  const taskTitle=document.getElementsByClassName('task-title')
//  for(let titles of taskTitle){
//     const title=titles.innerText
 const time=new Date().toLocaleTimeString()
 const card = btn.parentElement.parentElement;

    
    const title = card.getElementsByClassName('task-title')[0].innerText;

 
 
const p=document.createElement('p')
p.innerText=`
${title} task is completed at ${time}`

hisTory.appendChild(p)
 
 


if(updateTaskNum==0){
    alert("all task complete")
}
    })
}

// for clear history
document.getElementById('clear-history')
.addEventListener('click',function(){
    document.getElementById('history').innerText=''
})
// const body=document.getElementById('body')


    document.getElementById('change-bg')
.addEventListener('click',function(){
    const colors = ["#FF4C4C","#4CFF4C","#4C4CFF","#FFFF4C",'#F4F7FF'];
const randomColor=colors[Math.floor(Math.random()*colors.length)]
body.style.backgroundColor=randomColor

})
const dateBox=document.getElementById('date-box')
dateBox.classList.add('w-6/12')
const span = document.createElement('span')
const date=new Date().toDateString();
span.innerText=date
dateBox.appendChild(span)


document.getElementById('discover-box')
.addEventListener('click',function(){
    window.location.href='/blog.html'
})


// back btn funtionality
