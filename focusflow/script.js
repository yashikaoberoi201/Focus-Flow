const taskForm=document.getElementById('taskForm');
const taskInput=document.getElementById('taskInput');
const taskList=document.getElementById('taskList');
const emptyState=document.getElementById('emptyState');
let tasks=JSON.parse(localStorage.getItem('focusflow-tasks')||'[]');
let filter='all';
document.getElementById('today').textContent=new Date().toLocaleDateString(undefined,{weekday:'long',month:'short',day:'numeric'});
function save(){localStorage.setItem('focusflow-tasks',JSON.stringify(tasks));render()}
function render(){
  taskList.innerHTML='';
  const visible=tasks.filter(t=>filter==='all'||(filter==='done'?t.done:!t.done));
  visible.forEach(task=>{
    const li=document.createElement('li');li.className='task-item'+(task.done?' done':'');
    const check=document.createElement('input');check.type='checkbox';check.checked=task.done;check.setAttribute('aria-label','Mark task complete');
    check.addEventListener('change',()=>{task.done=check.checked;save()});
    const label=document.createElement('span');label.textContent=task.text;
    const del=document.createElement('button');del.className='delete';del.textContent='×';del.setAttribute('aria-label','Delete task');
    del.addEventListener('click',()=>{tasks=tasks.filter(t=>t.id!==task.id);save()});
    li.append(check,label,del);taskList.appendChild(li);
  });
  const done=tasks.filter(t=>t.done).length,total=tasks.length,pct=total?Math.round(done/total*100):0;
  emptyState.style.display=visible.length?'none':'block';
  document.getElementById('totalCount').textContent=total;
  document.getElementById('doneCount').textContent=done;
  document.getElementById('completedCount').textContent=done;
  document.getElementById('progressText').textContent=pct+'%';
  document.getElementById('taskLabel').textContent=total+' task'+(total===1?'':'s');
  document.getElementById('progressLabel').textContent=done+' of '+total+' done';
  document.getElementById('progressBar').style.width=pct+'%';
}
taskForm.addEventListener('submit',e=>{e.preventDefault();const text=taskInput.value.trim();if(!text)return;tasks.unshift({id:Date.now(),text,done:false});taskInput.value='';save()});
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelector('.filter.active').classList.remove('active');btn.classList.add('active');filter=btn.dataset.filter;render()}));

let seconds=25*60,interval=null;
const timer=document.getElementById('timer'),startBtn=document.getElementById('startBtn');
function showTime(){timer.textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0')}
startBtn.addEventListener('click',()=>{
  if(interval){clearInterval(interval);interval=null;startBtn.textContent='Resume focus';return}
  startBtn.textContent='Pause';
  interval=setInterval(()=>{seconds--;showTime();if(seconds<=0){clearInterval(interval);interval=null;startBtn.textContent='Start focus';alert('Focus session complete. Great work!');}},1000);
});
document.getElementById('resetBtn').addEventListener('click',()=>{clearInterval(interval);interval=null;seconds=25*60;showTime();startBtn.textContent='Start focus'});
render();showTime();
