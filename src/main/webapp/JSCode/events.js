// let editButton=document.getElementById('editButton')
// let deleteButton=document.getElementById('deleteButton')
let alerts=document.getElementById('alerts')
let plugin=document.getElementById('plugins')
let history=document.getElementById('history')
let createAlert=document.getElementById('createAlert')
let createPlugin=document.getElementById('createPlugin')
let pluginSelect=document.getElementById('pluginSelect')
let cancelButton=document.getElementById('cancelButton')
let cancelButton2=document.getElementById('cancelButton2')
// editButton.addEventListener('click',()=>{

// })

// deleteButton.addEventListener('click',()=>{

// })


alerts.addEventListener('click',()=>{
    switchNav('alerts')
})

plugin.addEventListener('click',()=>{
    switchNav('plugins')
})

history.addEventListener('click',()=>{
    switchNav('history')
})

createAlert.addEventListener('click',()=>{
    document.getElementById('modalOverlay').classList.add('open');
    resetModal()
})

createPlugin.addEventListener('click',()=>{
    document.getElementById('modalOverlay').classList.add('open');
    resetModal()
})

pluginSelect.addEventListener('change',()=>{
    const queryEl = document.getElementById('alertQuery');
    queryEl.placeholder = "SELECT * FROM orders\nWHERE status = 'failed'\n  AND created_at > NOW() - INTERVAL 5 MINUTE;";
})

cancelButton.addEventListener('click',()=>{
    document.getElementById('modalOverlay').classList.remove('open');
})

cancelButton2.addEventListener('click',()=>{
    document.getElementById('modalOverlay').classList.remove('open');
})

function handleOverlayClick(e) {
    if (e.target === document.getElementById('modalOverlay')) closeModal();
  }



function switchNav(viewName) {
    // Update sidebar active state
    document.querySelectorAll('.nav-item').forEach(el => {
      el.classList.toggle('active', el.dataset.view === viewName);
    });
    // Update view
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const target = document.getElementById('view-' + viewName);
    if (target) target.classList.add('active');
}



function resetModal() {
    document.getElementById('notifyEmail').checked = true;
    document.getElementById('notifyWA').checked = false;
    document.getElementById('section-query').classList.add('collapsed');
    document.getElementById('section-notify').classList.add('collapsed');
  }